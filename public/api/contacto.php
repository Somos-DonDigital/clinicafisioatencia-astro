<?php
// Formularios de la web (cita, trabaja con nosotros y sugerencias) -> correo de la clínica.
// Funciona en el hosting de la clínica (PHP con mail()). En GitHub Pages no se ejecuta.
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

const DESTINO   = 'contacto@clinicafisioatencia.com';
const REMITENTE = 'web@clinicafisioatencia.com'; // debe existir o estar autorizado en el hosting (SPF)
const MAX_CV    = 5 * 1024 * 1024;               // 5 MB
const ESPERA    = 30;                            // segundos entre envíos por IP

function salir(bool $ok, string $txt, int $code = 200): void {
  http_response_code($code);
  echo json_encode($ok ? ['ok' => true, 'mensaje' => $txt] : ['ok' => false, 'error' => $txt], JSON_UNESCAPED_UNICODE);
  exit;
}
function campo(string $k, int $max = 300): string {
  $v = trim((string)($_POST[$k] ?? ''));
  $v = str_replace(["\r", "\0"], '', $v);
  return mb_substr($v, 0, $max);
}
function linea(string $v): string { return preg_replace('/[\r\n]+/', ' ', $v); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') salir(false, 'Método no permitido.', 405);
if (campo('web') !== '') salir(true, 'Mensaje enviado.'); // campo trampa para bots

// Límite de envíos por IP
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$marca = sys_get_temp_dir() . '/cfa_form_' . md5($ip);
if (is_file($marca) && time() - (int)filemtime($marca) < ESPERA) salir(false, 'Espera unos segundos antes de volver a enviar.', 429);
@touch($marca);

$tipo = campo('tipo', 20);
if (campo('privacidad') !== 'si') salir(false, 'Debes aceptar la política de privacidad.', 422);

$nombre = linea(campo('nombre', 120));
$tel    = linea(campo('telefono', 40));
$email  = linea(campo('email', 160));
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) salir(false, 'El correo electrónico no es válido.', 422);

$adjunto = null;
switch ($tipo) {
  case 'cita':
    if ($nombre === '' || $tel === '') salir(false, 'Indica tu nombre y un teléfono.', 422);
    $asunto = 'Solicitud de cita: ' . $nombre;
    $cuerpo = "Nueva solicitud de cita desde la web\n\n"
      . "Nombre: $nombre\nTeléfono: $tel\nCorreo: " . ($email ?: '-') . "\n"
      . 'Tratamiento: ' . (linea(campo('servicio', 120)) ?: 'No lo sabe / valoración') . "\n"
      . 'Preferencia: ' . linea(campo('preferencia', 30)) . "\n\n"
      . "Mensaje:\n" . (campo('mensaje', 3000) ?: '-') . "\n";
    $ok = 'Solicitud enviada. Te llamaremos lo antes posible para darte cita.';
    break;

  case 'trabajo':
    if ($nombre === '' || $tel === '' || $email === '') salir(false, 'Rellena nombre, correo y teléfono.', 422);
    $asunto = 'Candidatura: ' . $nombre;
    $cuerpo = "Nueva candidatura desde «Trabaja con nosotros»\n\n"
      . "Nombre: $nombre\nCorreo: $email\nTeléfono: $tel\n\n"
      . "Presentación:\n" . campo('presentacion', 5000) . "\n";
    $f = $_FILES['cv'] ?? null;
    if (!$f || ($f['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) salir(false, 'Adjunta tu currículum.', 422);
    if ($f['size'] > MAX_CV) salir(false, 'El currículum no puede pasar de 5 MB.', 422);
    $ext = strtolower(pathinfo((string)$f['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, ['pdf', 'doc', 'docx', 'odt'], true)) salir(false, 'El currículum debe ser PDF, DOC, DOCX u ODT.', 422);
    $adjunto = ['nombre' => 'CV-' . preg_replace('/[^A-Za-z0-9_-]+/', '-', $nombre) . '.' . $ext, 'datos' => file_get_contents($f['tmp_name'])];
    $ok = 'Candidatura enviada. Gracias por tu interés.';
    break;

  case 'sugerencia':
    $texto = campo('sugerencia', 5000);
    if ($texto === '') salir(false, 'Escribe tu sugerencia.', 422);
    $asunto = 'Sugerencia desde la web';
    $cuerpo = "Nueva sugerencia desde la web\n\n"
      . 'Nombre: ' . ($nombre ?: 'Anónimo') . "\nCorreo: " . ($email ?: '-') . "\nTeléfono: " . ($tel ?: '-') . "\n\n"
      . "Sugerencia:\n$texto\n";
    $ok = 'Gracias. Hemos recibido tu sugerencia.';
    break;

  default:
    salir(false, 'Formulario no válido.', 400);
}

$cab = ['From: Web Clínica Rafael Atencia <' . REMITENTE . '>', 'MIME-Version: 1.0'];
if ($email !== '') $cab[] = 'Reply-To: ' . $email;
$asuntoEnc = '=?UTF-8?B?' . base64_encode($asunto) . '?=';

if ($adjunto) {
  $limite = 'cfa_' . bin2hex(random_bytes(8));
  $cab[] = "Content-Type: multipart/mixed; boundary=\"$limite\"";
  $msg = "--$limite\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$cuerpo\r\n"
    . "--$limite\r\nContent-Type: application/octet-stream; name=\"{$adjunto['nombre']}\"\r\nContent-Transfer-Encoding: base64\r\n"
    . "Content-Disposition: attachment; filename=\"{$adjunto['nombre']}\"\r\n\r\n"
    . chunk_split(base64_encode($adjunto['datos'])) . "--$limite--";
} else {
  $cab[] = 'Content-Type: text/plain; charset=UTF-8';
  $msg = $cuerpo;
}

if (!@mail(DESTINO, $asuntoEnc, $msg, implode("\r\n", $cab), '-f' . REMITENTE)) {
  salir(false, 'No se ha podido enviar. Llámanos al 956 51 32 54.', 500);
}
salir(true, $ok);
