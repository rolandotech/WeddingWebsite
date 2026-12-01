<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
  exit;
}

$configPath = __DIR__ . '/mail-config.php';
if (!is_file($configPath)) {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'Mail is not configured yet.']);
  exit;
}

$config = require $configPath;
if (empty($config['token']) || empty($config['mailbox_id']) || empty($config['to'])) {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'Please set the Hostinger Mail API details in mail-config.php.']);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
  $data = $_POST;
}

$type = $data['type'] ?? 'rsvp';
$name = trim((string) ($data['name'] ?? ''));
$email = trim((string) ($data['email'] ?? ''));
$phone = trim((string) ($data['phone'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));
$attending = ($data['attending'] ?? '') === 'yes' ? 'Yes, I will be there.' : 'No, I cannot make it.';

if ($name === '') {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Please enter a name.']);
  exit;
}

if ($type === 'rsvp' && ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL))) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Please enter a valid email.']);
  exit;
}

$when = date('F j, Y g:i A');
$subject = $type === 'wish'
  ? "Wedding wish from {$name}"
  : "Wedding RSVP from {$name}";

$body = $type === 'wish'
  ? "A guest left a wedding wish.\n\nName: {$name}\nSent: {$when}\n\nMessage:\n{$message}\n"
  : "A guest submitted an RSVP.\n\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . "Phone: {$phone}\n"
    . "Attending: {$attending}\n"
    . "Guests: 1 (one person per invitation)\n"
    . "Sent: {$when}\n\n"
    . "Message:\n" . ($message !== '' ? $message : '(none)') . "\n";

try {
  hostinger_send($config, $subject, $body);
  echo json_encode(['ok' => true]);
} catch (Throwable $error) {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'Could not send the email. Please try again later.']);
}

function hostinger_send(array $config, string $subject, string $body): void
{
  $url = 'https://api.mail.hostinger.com/api/v1/mailboxes/'
    . rawurlencode($config['mailbox_id'])
    . '/send';

  $payload = json_encode([
    'to' => [$config['to']],
    'displayName' => $config['from_name'] ?? 'Wedding RSVP',
    'subject' => $subject,
    'text' => $body,
  ]);

  $ch = curl_init($url);
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
      'Authorization: Bearer ' . $config['token'],
      'Content-Type: application/json',
      'Accept: application/json',
    ],
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 25,
  ]);
  $response = curl_exec($ch);
  $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
  $curlError = curl_error($ch);
  curl_close($ch);

  if ($response === false) {
    throw new RuntimeException($curlError ?: 'Hostinger request failed');
  }
  if ($status < 200 || $status >= 300) {
    throw new RuntimeException('Hostinger rejected the message (' . $status . ')');
  }
}
