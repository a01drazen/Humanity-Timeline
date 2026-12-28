<canvas id="planet" aria-hidden="true"></canvas>
<header>
  <a class="ime" href="#">Atlas predaja</a>
  <div class="izbori">
    <label><span class="skriveno">Kojim putem</span><select id="put"></select></label>
    <label><span class="skriveno">Redoslijed</span><select id="red"><option value="">Kad je zapisano</option><option value="radnja">Kad se zbiva</option></select></label>
    <button type="button" id="trazi">Traži</button>
  </div>
</header>
<main>
  <section id="pocetak">
    <h1>Listaj i putuj kroz vrijeme</h1>
    <p id="uvod"></p>
    <p class="tihi">Podloga stranice je gradivo na kojem je priča ostala zapisana, od leda i gline do tiska. Planet se okreće prema mjestu priče.</p>
    <p class="poc-gumbi"><a class="gumb" href="#k=1" id="kreni">Kreni od leda</a></p>
  </section>
  <ol id="koraci"></ol>
  <footer id="kraj"></footer>
</main>
<nav id="jezgra" aria-label="Slojevi vremena"></nav>
<div id="natpis-sloja" aria-hidden="true" hidden></div>
