import { NgModule } from "@angular/core";
import { DIRECTIVES } from "./directives/index";

@NgModule({
  declarations: [...DIRECTIVES],
  exports: [...DIRECTIVES],
})
export class ProdemgeUiModule {}
