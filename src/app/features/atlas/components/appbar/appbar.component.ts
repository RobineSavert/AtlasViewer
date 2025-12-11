import { Component } from '@angular/core';
import { AppBarModule } from '@progress/kendo-angular-navigation';
import { ButtonModule } from '@progress/kendo-angular-buttons';
import { IconsModule } from '@progress/kendo-angular-icons';
import { searchIcon, userIcon, gearIcon } from '@progress/kendo-svg-icons';
import { KENDO_ICONS, SVGIcon } from '@progress/kendo-angular-icons';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [AppBarModule, ButtonModule, IconsModule, KENDO_ICONS],
  templateUrl: './appbar.component.html',
  styleUrls: ['./appbar.component.scss'],
})
export class AppTopBar {
  public userSVG: SVGIcon = userIcon;
  public searchSVG: SVGIcon = searchIcon;
  public gearSVG: SVGIcon = gearIcon;
}
