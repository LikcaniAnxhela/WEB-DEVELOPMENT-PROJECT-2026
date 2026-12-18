
<?php

header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["message" => "Method not allowed."]);
    exit;
}

require_once __DIR__ . "/../config/database.php";

// Start session
session_start([
    "use_strict_mode" => 1,
    "cookie_httponly" => true,
    "cookie_samesite" => "Lax",
    "cookie_secure" => !empty($_SERVER["HTTPS"])
        && $_SERVER["HTTPS"] !== "off"
]);

// Receive login data
$email = $_POST["email"] ?? "";
$password = $_POST["password"] ?? "";

// Validate input
if (!is_string($email) || !is_string($password)) {
    http_response_code(400);
    echo json_encode(["message" => "Invalid input."]);
    exit;
}

$email = trim($email);

if ($email === "" || $password === "") {
    http_response_code(400);
    echo json_encode([
        "message" => "Email and password are required."
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["message" => "Invalid email address."]);
    exit;
}

try {
    // Find the registered user
    $stmt = $pdo->prepare(
        "SELECT user_id, name, email, password_hash
         FROM users WHERE email = ?"
    );

    $stmt->execute([$email]);
    $user = $stmt->fetch();

    // Verify password
    if (!$user || !password_verify(
        $password,
        $user["password_hash"]
    )) {
        http_response_code(401);
        echo json_encode([
            "message" => "Invalid email or password."
        ]);
        exit;
    }

    // Prevent session fixation
    session_regenerate_id(true);

    // Save user information in session
    $_SESSION["user_id"] = $user["user_id"];
    $_SESSION["name"] = $user["name"];
    $_SESSION["email"] = $user["email"];

    http_response_code(200);

    echo json_encode([
        "message" => "Login successful!",
        "user" => [
            "user_id" => $user["user_id"],
            "name" => $user["name"],
            "email" => $user["email"]
        ]
    ]);

} catch (PDOException $e) {
    error_log($e->getMessage());

    http_response_code(500);
    echo json_encode(["message" => "Login failed."]);
}
