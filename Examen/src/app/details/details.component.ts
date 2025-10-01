import { Component } from '@angular/core';
import { ButtonBasicDemo } from '../button/button.component';
import { InputTextFloatlabelDemo } from '../input-text/input-text.component';
import { MenubarBasicDemo } from '../menu-bar/menu-bar.component';
import { ImageBasicDemo } from '../imagen/imagen.component';
import { ToastSeverityDemo } from '../toast/toast.component';

@Component({
  selector: 'app-details',
  imports: [ButtonBasicDemo, InputTextFloatlabelDemo, MenubarBasicDemo, ImageBasicDemo, ToastSeverityDemo],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {

}
