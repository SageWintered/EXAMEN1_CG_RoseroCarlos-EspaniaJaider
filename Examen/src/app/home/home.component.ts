import { Component } from '@angular/core';
import { ButtonBasicDemo } from '../button/button.component';
import { MenubarBasicDemo } from '../menu-bar/menu-bar.component';
import { CardAdvancedDemo1 } from '../card1/cards.component';
import { InputTextFloatlabelDemo } from '../input-text/input-text.component';
import { CardAdvancedDemo2 } from '../card2/card2.component';
import { CardAdvancedDemo3 } from '../card3/card3.component';
import { AccordionBasicDemo } from '../accordion/accordion.component';
import { ImageBasicDemo } from '../imagen/imagen.component';
import { ImageBasicDemo2 } from '../imagen2/imagen2.component';


@Component({
  selector: 'app-home',
  imports: [ButtonBasicDemo, InputTextFloatlabelDemo, MenubarBasicDemo, CardAdvancedDemo1, CardAdvancedDemo2, CardAdvancedDemo3, AccordionBasicDemo, ImageBasicDemo,ImageBasicDemo2],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
