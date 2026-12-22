
<?php

header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);
    echo json_encode(["message" => "Method not allowed."]);
    exit;
}

session_start([
    "use_strict_mode" => 1,
    "cookie_httponly" => true,
    "cookie_samesite" => "Lax",
    "cookie_secure" => !empty($_SERVER["HTTPS"])
        && $_SERVER["HTTPS"] !== "off"
]);

if (!isset($_SESSION["user_id"])) {
    http_response_code(401);
    echo json_encode([
        "authenticated" => false,
        "message" => "Not logged in."
    ]);
    exit;
}

http_response_code(200);

echo json_encode([
    "authenticated" => true,
    "user" => [
        "user_id" => $_SESSION["user_id"],
        "name" => $_SESSION["name"],
        "email" => $_SESSION["email"]
    ]
]);
