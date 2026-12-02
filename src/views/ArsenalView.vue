<script setup lang="ts">
import ParallaxHero from '../components/ParallaxHero.vue'
import heroIllustration from '../assets/images/index_survie.jpg'
import { armors, moveLabel, weaponCategories } from '../data/arsenal'
</script>

<template>
  <article class="arsenal">
    <ParallaxHero :illustration-url="heroIllustration" :intensity="0.24">
      <p class="arsenal-mark tag">Équipement</p>
      <h1 class="arsenal-title">Arsenal</h1>
      <p class="arsenal-lead prose">
        Une arme enchaîne une suite d’actions : un ou plusieurs déplacements, puis une attaque ou un
        effet. Chaque arme propose une ou deux suites, à lire de gauche à droite.
      </p>
    </ParallaxHero>

    <div class="container arsenal-main">
      <nav class="arsenal-jump" aria-label="Sections de l’arsenal">
        <a v-for="category in weaponCategories" :key="category.id" :href="`#${category.id}`">
          {{ category.title }}
        </a>
        <a href="#armures">Armures</a>
        <a href="#bouclier">Bouclier</a>
      </nav>

      <section class="arsenal-legend" aria-label="Lecture d’une suite">
        <p><strong>Déplacement</strong> · nombre maximum de cases</p>
        <p><strong>Attaque / effet</strong> · dégâts, portée et effets</p>
      </section>

      <section
        v-for="category in weaponCategories"
        :id="category.id"
        :key="category.id"
        class="arsenal-category"
        :aria-labelledby="`${category.id}-title`"
      >
        <h2 :id="`${category.id}-title`">{{ category.title }}</h2>

        <article v-for="weapon in category.weapons" :id="weapon.id" :key="weapon.id" class="weapon">
          <header class="weapon__head">
            <h3>{{ weapon.name }}</h3>
            <ul v-if="weapon.cooldown || weapon.noType" class="weapon__badges">
              <li v-if="weapon.cooldown">Cooldown {{ weapon.cooldown }} tours</li>
              <li v-if="weapon.noType">Aucun type possible</li>
            </ul>
          </header>

          <div class="weapon__suites" :data-count="weapon.suites.length">
            <section v-for="suite in weapon.suites" :key="suite.id" class="suite">
              <p class="suite__label">Suite {{ suite.id }}</p>
              <ol class="suite__flow">
                <li
                  v-for="(step, index) in suite.steps"
                  :key="index"
                  class="step"
                  :data-kind="step.kind"
                >
                  <template v-if="step.kind === 'move'">
                    <span class="step__kind">Déplacement</span>
                    <span class="step__main">{{ moveLabel(step.squares) }}</span>
                  </template>
                  <template v-else>
                    <span class="step__kind">{{ step.label }}</span>
                    <span class="step__main">{{ step.detail }}</span>
                    <span v-for="note in step.notes" :key="note" class="step__note">{{ note }}</span>
                  </template>
                </li>
              </ol>
            </section>
          </div>
        </article>
      </section>

      <section id="armures" class="arsenal-category" aria-labelledby="armures-title">
        <h2 id="armures-title">Armures &amp; boucliers</h2>
        <p class="arsenal-kicker">Se protéger dans la Frontière</p>

        <h3 id="fonctionnement-armures">Fonctionnement des armures</h3>
        <p>
          Les armures sont des défenses qui modifient les dégâts reçus. Elles fonctionnent sous forme
          de plaques : <strong>une plaque équivaut à 2 PV</strong>.
        </p>
        <p class="arsenal-example">
          Exemple : si un joueur possédant 3 plaques subit 5 DGT, deux plaques sont détruites mais la
          dernière demeure intacte et résiste à l’attaque.
        </p>
        <p>
          Si une armure est détruite, son porteur ne bénéficie plus de la réduction lors des combats
          mais garde le bonus actif. De plus, lorsqu’une armure est détruite, les dégâts subis
          réduisent la barre de bouclier.
        </p>

        <h3>Catalogue d’armures</h3>
        <div class="armor-grid">
          <article v-for="armor in armors" :id="armor.id" :key="armor.id" class="armor">
            <h3>{{ armor.name }}</h3>
            <dl class="armor__stats">
              <div>
                <dt>Réduction</dt>
                <dd>{{ armor.reduction }}</dd>
              </div>
              <div>
                <dt>Plaques</dt>
                <dd>{{ armor.plates }}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{{ armor.type }}</dd>
              </div>
              <div>
                <dt>Bonus</dt>
                <dd>{{ armor.bonus }}</dd>
              </div>
            </dl>
            <p v-if="armor.compatible" class="armor__compat">
              <span>Armes compatibles</span>
              {{ armor.compatible }}
            </p>
          </article>
        </div>
      </section>

      <section id="bouclier" aria-labelledby="bouclier-title">
        <h2 id="bouclier-title">Fonctionnement du bouclier</h2>
        <p>
          Le bouclier fonctionne comme une deuxième barre de vie qui remonte à
          <strong>100 %</strong> après chaque combat.
        </p>
        <p>
          Équiper un bouclier met à jour la valeur maximale de sa barre. Exemple : un joueur équipe
          un bouclier de 10 charges et son bouclier sera noté <strong>10/10</strong>.
        </p>
      </section>
    </div>
  </article>
</template>

<style src="./ArsenalView.css"></style>
