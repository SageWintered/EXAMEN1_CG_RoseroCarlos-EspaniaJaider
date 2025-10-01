import { Component } from '@angular/core';
import { ButtonBasicDemo } from '../button/button.component';
import { InputTextBasicDemo } from '../input-text/input-text.component';
import { MenubarBasicDemo } from '../menu-bar/menu-bar.component';
import { CardAdvancedDemo1 } from '../card1/cards.component';
import { CardAdvancedDemo2 } from '../card2/card2.component';
import { CardAdvancedDemo3 } from '../card3/card3.component';


@Component({
  selector: 'app-home',
  imports: [ButtonBasicDemo, InputTextBasicDemo, MenubarBasicDemo, CardAdvancedDemo1, CardAdvancedDemo2, CardAdvancedDemo3],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
