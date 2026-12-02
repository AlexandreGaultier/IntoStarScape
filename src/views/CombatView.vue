<script setup lang="ts">
import ParallaxHero from '../components/ParallaxHero.vue'
import heroIllustration from '../assets/images/index_survie.jpg'
</script>

<template>
  <article class="combat">
    <ParallaxHero :illustration-url="heroIllustration" :intensity="0.24">
      <p class="combat-mark tag">Tactique</p>
      <h1 class="combat-title">Combat &amp; équipement</h1>
      <p class="combat-lead prose">
        Combats sur <strong>battlemap</strong> avec distances lisibles, objectif de parties
        <strong>courtes</strong> : peu de PV, boucliers et armures comme barres tactiques. Le soin
        reste à trancher (compétences, seringues à charges, loot…).
      </p>
    </ParallaxHero>

    <div class="container combat-main">
      <section aria-labelledby="tour-title">
        <h2 id="tour-title">Structure d’un combat</h2>
        <ul class="combat-list">
          <li>
            Le MJ décide qui commence à jouer entre les joueurs et leurs opposants.
          </li>
          <li>
            A leur tour, les joueurs décident qui jouent entre eux.
          </li>
          <li>
            Celui désigné peut se servir d'une arme et de son profil A ou B pour se déplacer et attaquer. Puis il désigne le joueur qui va jouer après lui.
          </li>
          <li>
            Le MJ peut trancher l'ordre de jeu et faire joueur les opposants à tout moment ou par un lancer de dé entre chaque joueur. Il décide aussi quand les joueurs reprennent la main.
          </li>
          <li>
            Enfin, lorsque tous les joueurs et tous les opposants ont joué, on repart pour un nouveau tour jusqu'à ce que tous les joueurs et tous les opposants soient hors combat.
          </li>
        </ul>
      </section>

      <section aria-labelledby="pv-title">
        <h2 id="pv-title">PV, boucliers &amp; armures</h2>
        <div class="combat-bars">
          <div class="combat-bar combat-bar--hp">
            <h3>Points de vie</h3>
            <p>
              Les dégâts retirent des PV. À 0 : hors combat, besoin d’aide. Les dégâts
              <strong>thermiques</strong> sont plus efficaces contre les PV « à nu ».
            </p>
          </div>
          <div class="combat-bar combat-bar--shield">
            <h3>Boucliers</h3>
            <p>
              Barre bleue absorbant <strong>avant</strong> les PV. Une salve entière contre le
              bouclier restant : si 1 pt de bouclier et 5 dégâts, le bouclier tombe à 0 sans toucher
              les PV. Les dégâts <strong>électriques</strong> sont plus efficaces.
            </p>
          </div>
          <div class="combat-bar combat-bar--armor">
            <h3>Armures</h3>
            <p>
              Barre jaune supplémentaire. Les dégâts <strong>corrosifs</strong> y sont particulièrement
              efficaces.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="portee-title">
        <h2 id="portee-title">Portées</h2>
        <p class="muted">Valeurs indicatives, ajustement après playtests.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Distance</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Courte</td><td>0 à 3</td></tr>
              <tr><td>Moyenne</td><td>7</td></tr>
              <tr><td>Longue</td><td>10</td></tr>
              <tr><td>Très longue</td><td>14</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      
    </div>
  </article>
</template>

<style src="./CombatView.css"></style>
