
<?php

header("Content-Type: application/json");

require_once __DIR__ . "/../config/database.php";


if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["message" => "Method not allowed."]);
    exit;
}

// Receive form data
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$password = $_POST["password"] ?? "";
$confirmPassword = $_POST["confirm-password"] ?? "";

// Validate required fields
if (empty($name) || empty($email) ||
    empty($password) || empty($confirmPassword)) {
    http_response_code(400);
    echo json_encode(["message" => "All fields are required."]);
    exit;
}

// Validate name and email lengths
if (strlen($name) > 100 || strlen($email) > 150) {
    http_response_code(400);
    echo json_encode(["message" => "Name or email is too long."]);
    exit;
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["message" => "Invalid email address."]);
    exit;
}

// Validate password length
if (strlen($password) < 8 || strlen($password) > 72) {
    http_response_code(400);
    echo json_encode([
        "message" => "Password must be between 8 and 72 bytes."
    ]);
    exit;
}

// Check if passwords match
if ($password !== $confirmPassword) {
    http_response_code(400);
    echo json_encode(["message" => "Passwords do not match."]);
    exit;
}

try {
    // Check if email already exists
    $stmt = $pdo->prepare(
        "SELECT user_id FROM users WHERE email = ?"
    );

    $stmt->execute([$email]);

    if ($stmt->fetch()) {
        http_response_code(409);
        echo json_encode([
            "message" => "Email is already registered."
        ]);
        exit;
    }

    // Securely hash the password
    $passwordHash = password_hash(
        $password,
        PASSWORD_DEFAULT
    );

    // Insert new user
    $stmt = $pdo->prepare(
        "INSERT INTO users (name, email, password_hash)
         VALUES (?, ?, ?)"
    );

    $stmt->execute([$name, $email, $passwordHash]);

    http_response_code(201);

    echo json_encode([
        "message" => "Registration successful!"
    ]);

} catch (PDOException $e) {
    if (($e->errorInfo[1] ?? null) == 1062) {
        http_response_code(409);
        echo json_encode([
            "message" => "Email is already registered."
        ]);
        exit;
    }

    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        "message" => "Registration failed."
    ]);
}
