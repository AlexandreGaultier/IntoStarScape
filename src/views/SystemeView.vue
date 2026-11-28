<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ParallaxHero from '../components/ParallaxHero.vue'
import heroIllustration from '../assets/images/index_hero_background2.jpg'
</script>

<template>
  <article class="systeme">
    <ParallaxHero :illustration-url="heroIllustration" :intensity="0.22">
      <p class="systeme-mark tag">Mécaniques</p>
      <h1 class="systeme-title">Système de jeu</h1>
      <p class="systeme-lead prose">
        StarScape repose sur un <strong>pool de d8</strong> : on oppose réussites et échecs, puis
        la majorité tranche.
      </p>
    </ParallaxHero>

    <div class="container systeme-main">
      <section aria-labelledby="tests-title">
        <h2 id="tests-title">Le test</h2>
        <p>
          Lors d’un test (par exemple forcer une porte), le joueur lance autant de dés à 8 faces
          qu’il a de points dans l’attribut demandé (ici : <strong>Corps</strong>) et ajoute les
          points de la compétence demandée (ici : <strong>Force</strong>).
        </p>
        <p class="systeme-example">
          Exemple : un joueur ayant <strong>2</strong> en Corps et <strong>3</strong> en Force lance
          <strong>5</strong> dés à 8 faces.
        </p>

        <div class="systeme-grid systeme-grid--dice">
          <div>
            <h3>Lecture d’un dé</h3>
            <p class="systeme-hint">
              On lance un dé à 8 faces, et on lit le résultat.
            </p>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Face</th>
                    <th>Lecture</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>7 · 8</td>
                    <td>Réussite</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Échec</td>
                  </tr>
                  <tr>
                    <td>2 à 6</td>
                    <td>Ni échec ni réussite</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3>Lecture des résultats</h3>
            <p class="systeme-hint">
              On compte le nombre d’échecs et de réussites, puis on compare.
            </p>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Résultat</th>
                    <th>Condition</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Échec catastrophique</td>
                    <td>Majorité d’échecs, sans aucune réussite.</td>
                  </tr>
                  <tr>
                    <td>Échec tempéré</td>
                    <td>Majorité d’échecs, avec au moins une réussite.</td>
                  </tr>
                  <tr>
                    <td>Réussite tempérée</td>
                    <td>Majorité de réussites, avec au moins un échec.</td>
                  </tr>
                  <tr>
                    <td>Réussite triomphante</td>
                    <td>Majorité de réussites, sans aucun échec.</td>
                  </tr>
                  <tr>
                    <td>Égalité</td>
                    <td>
                      Autant d’échecs que de réussites : l’action est une réussite tempérée.
                    </td>
                  </tr>
                  <tr>
                    <td>Ni échec ni réussite</td>
                    <td>
                      Aucun dé n’est un échec ni une réussite : réussite tempérée, sauf choix
                      contraire du MJ.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="attr-title">
        <h2 id="attr-title">Attributs &amp; compétences</h2>
        <p>
          Il existe <strong style="color: #ffc107;">4 attributs</strong> : <strong style="color: #ffffff;">Corps</strong>, <strong style="color: #ffffff;">Réflexes</strong>, <strong style="color: #ffffff;">Esprit</strong> et <strong style="color: #ffffff;">Présence</strong>. Chacun
          regroupe <strong style="color: #ffc107;">3 compétences</strong>, soit 12 compétences au total.
        </p>
        <p>
          La création de personnage, les PV de départ et le bouclier sont sur la page
          <RouterLink to="/personnage">Personnage</RouterLink>.
        </p>

        <div class="systeme-grid">
          <div>
            <h3>Corps</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Compétence</th>
                    <th>Utilité</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Force</td>
                    <td>Soulever, pousser, casser, forcer une porte, immobiliser quelqu’un.</td>
                  </tr>
                  <tr>
                    <td>Endurance</td>
                    <td>Résister aux blessures, poisons, froid, chaleur, fatigue, environnements hostiles.</td>
                  </tr>
                  <tr>
                    <td>Athlétisme</td>
                    <td>Courir, sauter, escalader, nager, se déplacer vite dans un milieu difficile.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3>Réflexes</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Compétence</th>
                    <th>Utilité</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Tir</td>
                    <td>Armes à distance, précision, tirs difficiles.</td>
                  </tr>
                  <tr>
                    <td>Réaction</td>
                    <td>Esquive, initiative, réaction à un danger.</td>
                  </tr>
                  <tr>
                    <td>Mobilité</td>
                    <td>Déplacements rapides, acrobaties, repositionnement.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3>Esprit</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Compétence</th>
                    <th>Utilité</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Science</td>
                    <td>Comprendre technologies, phénomènes, biologie.</td>
                  </tr>
                  <tr>
                    <td>Ingénierie</td>
                    <td>Réparer, bricoler, ouvrir, désactiver.</td>
                  </tr>
                  <tr>
                    <td>Perception</td>
                    <td>Observer, enquêter, trouver des indices.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3>Présence</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Compétence</th>
                    <th>Utilité</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Persuasion</td>
                    <td>Convaincre, négocier, marchander.</td>
                  </tr>
                  <tr>
                    <td>Intimidation</td>
                    <td>Menacer, faire pression, provoquer.</td>
                  </tr>
                  <tr>
                    <td>Sang-froid</td>
                    <td>Résister à la peur, au stress, aux manipulations.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="arch-title">
        <h2 id="arch-title">Archétypes</h2>
        <p>
          Chaque personnage choisit <strong>deux archétypes</strong> : un archétype de
          <strong>combat</strong> et un archétype <strong>utilitaire</strong>. Ce sont des passifs,
          toujours actifs dès que leur condition est remplie.
        </p>

        <div class="systeme-grid">
          <div>
            <h3>Combat</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Archétype</th>
                    <th>Effet</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Franc-Tireur</td>
                    <td>
                      À 4 cases ou plus : +2 dégâts. Si aucun ennemi n’est à 3 cases à la fin de
                      son tour : <strong>Camouflé</strong>.
                    </td>
                  </tr>
                  <tr>
                    <td>Gardien</td>
                    <td>
                      Si le joueur subit 5 dégâts ou plus pendant son tour :
                      <strong>Enragé</strong>. Enragé : +3 dégâts au corps à corps.
                    </td>
                  </tr>
                  <tr>
                    <td>Éclaireur</td>
                    <td>
                      Après avoir parcouru au moins 5 cases pendant son tour :
                      <strong>Insaisissable</strong>. La prochaine attaque contre lui inflige −3
                      dégâts.
                    </td>
                  </tr>
                  <tr>
                    <td>Technicien</td>
                    <td>
                      Peut réparer immédiatement une arme enrayée sans lancer de dé. Peut aussi le
                      faire pour un allié sur une case adjacente.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3>Utilitaire</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Archétype</th>
                    <th>Effet</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Négociateur</td>
                    <td>Lors d’une négociation, peut relancer un dé de Présence une fois par scène.</td>
                  </tr>
                  <tr>
                    <td>Explorateur</td>
                    <td>
                      Lorsqu’il cherche un indice ou un passage caché, obtient automatiquement 1
                      succès supplémentaire.
                    </td>
                  </tr>
                  <tr>
                    <td>Médecin de terrain</td>
                    <td>
                      Peut soigner 2 PV à un allié adjacent une fois par scène, sans utiliser
                      d’objet.
                    </td>
                  </tr>
                  <tr>
                    <td>Infiltrateur</td>
                    <td>
                      Peut tenter une action de discrétion même dans une situation où elle serait
                      normalement impossible.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  </article>
</template>

<style src="./SystemeView.css"></style>
