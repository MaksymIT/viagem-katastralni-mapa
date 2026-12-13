<?php

header('Content-Type: application/json; charset=utf-8');

// Povolená katastrální území
$areas = [
    659541 => 'Jičín',
    641243 => 'Holín',
    740225 => 'Robousy',
    776530 => 'Valdice'
];

$area = (int) ($_GET['area'] ?? 0);

if ($area !== 0 && !isset($areas[$area])) {
    http_response_code(400);
    echo json_encode(['error' => 'Neplatné katastrální území']);
    exit;
}

// Zdroj dat ČÚZK
$url = 'https://ags.cuzk.gov.cz/arcgis/rest/services/RUIAN/MapServer/5/query';

$params = [
    'where' => $area === 0
    ? 'katastralniuzemi IN (659541,641243,740225,776530)'
    : 'katastralniuzemi=' . $area,
    'outFields' => 'id,cisloparcely,vymeraparcely,druhpozemkukod,katastralniuzemi,druhcislovanikod',
    'returnGeometry' => 'true',
    'outSR' => 4326,
    'f' => 'geojson'
];

// Požadavek na API
$ch = curl_init($url . '?' . http_build_query($params));

curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT => 60
]);

if (defined('CURLSSLOPT_NATIVE_CA')) {
    curl_setopt($ch, CURLOPT_SSL_OPTIONS, CURLSSLOPT_NATIVE_CA);
}

$response = curl_exec($ch);

if ($response === false || curl_getinfo($ch, CURLINFO_HTTP_CODE) !== 200) {
    http_response_code(502);

    echo json_encode([
        'error' => 'Nepodařilo se načíst data z ČÚZK',
        'detail' => curl_error($ch)
    ]);

    exit;
}

echo $response;
