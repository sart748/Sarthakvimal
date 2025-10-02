<?php
// php_api.php
// Run with: php -S localhost:8000 php_api.php
header("Content-Type: application/json");
class ProjectAPI {
  private $projects = [];

  public function __construct(){
    // sample data
    $this->projects = [
      ['id'=>1,'name'=>'Glass UI'],
      ['id'=>2,'name'=>'SVG Morph']
    ];
  }

  public function handle(){
    $path = $_SERVER['REQUEST_URI'];
    if (strpos($path, '/api/info') === 0) {
      echo json_encode(['ok'=>true,'server'=>'php-oop','time'=>date('c')]);
      return;
    }
    if ($path === '/api/projects' && $_SERVER['REQUEST_METHOD'] === 'GET') {
      echo json_encode(['projects'=>$this->projects]);
      return;
    }
    // fallback
    http_response_code(404);
    echo json_encode(['error'=>'not found']);
  }
}

$api = new ProjectAPI();
$api->handle();
