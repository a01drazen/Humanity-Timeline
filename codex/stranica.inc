<!doctype html>
<html lang="hr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Atlas predaja</title>
<style>@@CSS@@</style>
</head>
<body>
<header><div class="wrap bar">
<a class="brand" href="#pocetna"><svg viewBox="0 0 50 50" aria-hidden="true" fill="none" stroke="currentColor">
<circle cx="25" cy="25" r="19"/><circle cx="25" cy="25" r="16" stroke-dasharray=".8 2"/>
<path d="M9 9L25 20 41 9 30 25 41 41 25 30 9 41 20 25Z"/>
<path d="M25 1L29 21 49 25 29 29 25 49 21 29 1 25 21 21Z" fill="var(--night)"/>
<path d="M25 1V25L21 21ZM49 25H25L29 21ZM25 49V25L29 29ZM1 25H25L21 29Z" fill="currentColor"/></svg>Atlas predaja</a>
<nav aria-label="Glavni izbornik">
<a href="#pocetna">Početna</a><a href="#karta">Karta</a><a href="#vrijeme">Vremenska crta</a><a href="#mreza">Mreža</a><a href="#katalog">Katalog</a>
</nav>
<div class="tools"><button id="search" aria-label="Pretraži atlas"></button><a id="saved" href="#spremljeno" aria-label="Spremljeno" title="Spremljeno"></a></div>
</div></header>
<main id="app" tabindex="-1"></main>
<noscript>Za istraživanje atlasa uključi JavaScript u pregledniku.</noscript>
<footer><div class="wrap"><a href="#pocetna">Atlas predaja</a><span>Prijedlog dizajna · Codex</span><a href="#o-atlasu">O atlasu i izvorima</a></div></footer>
<dialog id="find" aria-label="Pretraži atlas">
<div class="line"><input type="search" id="query" placeholder="Ime, mjesto, događaj ili tema" aria-label="Upiši pojam"><button id="close" aria-label="Zatvori"></button></div>
<div id="hits"></div></dialog>
<div id="notice" role="status"></div>
<script type="application/json" id="data">@@DATA@@</script>
<script type="application/json" id="land">@@LAND@@</script>
<script type="application/json" id="rivers">@@RIVERS@@</script>
<script>@@D3@@</script>
<script>
'use strict';
@@JS@@
@@MAP@@
render();
</script>
</body></html>
