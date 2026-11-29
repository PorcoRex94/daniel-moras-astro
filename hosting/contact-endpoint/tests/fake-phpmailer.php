<?php

declare(strict_types=1);

// Sustituto de pruebas: se copia a un directorio temporal, nunca envía correo.
namespace PHPMailer\PHPMailer;

final class PHPMailer
{
    public const ENCRYPTION_STARTTLS = 'tls';
    public const ENCRYPTION_SMTPS = 'ssl';
    public const CHARSET_UTF8 = 'UTF-8';
    public string $Host = '';
    public int $Port = 0;
    public bool $SMTPAuth = false;
    public string $Username = '';
    public string $Password = '';
    public string $SMTPSecure = '';
    public string $CharSet = '';
    public string $Subject = '';
    public string $Body = '';
    private string $from = '';
    private string $recipient = '';
    private string $cc = '';
    private string $replyTo = '';

    public function __construct(bool $exceptions = false) {}
    public function isSMTP(): void {}
    public function isHTML(bool $value): void {}
    public function setFrom(string $address, string $name = ''): void { $this->from = $address; }
    public function addAddress(string $address): void { $this->recipient = $address; }
    public function addCC(string $address): void { $this->cc = $address; }
    public function addReplyTo(string $address): void { $this->replyTo = $address; }

    public function send(): bool
    {
        if (str_contains($this->Body, 'SMTP_SIMULADO')) throw new \RuntimeException('SMTP simulado');
        $path = getenv('CONTACT_TEST_OUTPUT');
        if (!is_string($path) || $path === '') throw new \RuntimeException('Sin archivo de prueba');
        $record = json_encode([
            'from' => $this->from, 'recipient' => $this->recipient, 'cc' => $this->cc, 'replyTo' => $this->replyTo,
            'smtpHost' => $this->Host, 'smtpPort' => $this->Port, 'smtpEncryption' => $this->SMTPSecure, 'smtpUser' => $this->Username,
            'subject' => $this->Subject, 'body' => $this->Body,
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
        if (file_put_contents($path, $record . "\n", FILE_APPEND | LOCK_EX) === false) {
            throw new \RuntimeException('No se pudo registrar el envío simulado');
        }
        return true;
    }
}
