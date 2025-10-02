import { Component, OnInit } from "@angular/core";
import { HeroComponent } from "../hero/hero.component";
import { InsuranceCategoriesComponent } from "../insurance-categories/insurance-categories.component";
import { AgencyFinderComponent } from "../agency-finder/agency-finder.component";
import { DamageReportCtaComponent } from "../damage-report/damage-report-cta.component";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [
    HeroComponent,
    InsuranceCategoriesComponent,
    AgencyFinderComponent,
    DamageReportCtaComponent
  ],
  template: `
    <app-hero></app-hero>
    <app-insurance-categories></app-insurance-categories>
    <app-agency-finder></app-agency-finder>
    <app-damage-report-cta></app-damage-report-cta>
  `
})
export class HomeComponent implements OnInit {

  ngOnInit(): void {
    const script = document.createElement('script');
    script.innerHTML = `
      (function(){
        if(!window.chatbase || window.chatbase("getState") !== "initialized") {
          window.chatbase = (...arguments) => {
            if(!window.chatbase.q) {
              window.chatbase.q = [];
            }
            window.chatbase.q.push(arguments);
          };
          window.chatbase = new Proxy(window.chatbase, {
            get(target, prop) {
              if(prop === "q") {
                return target.q;
              }
              return (...args) => target(prop, ...args);
            }
          });
        }

        const onLoad = function() {
          const script = document.createElement("script");
          script.src = "https://www.chatbase.co/embed.min.js";
          script.id = "ol97yLJsKDCFOYSmsro6Q";
          script.domain = "www.chatbase.co";
          document.body.appendChild(script);
        };

        if(document.readyState === "complete") {
          onLoad();
        } else {
          window.addEventListener("load", onLoad);
        }
      })();
    `;
    document.body.appendChild(script);
  }
}
