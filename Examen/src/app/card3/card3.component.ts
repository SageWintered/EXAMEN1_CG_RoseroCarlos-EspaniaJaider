import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'card3-advanced-demo',
    templateUrl: './card3.component.html',
    standalone: true,
    imports: [CardModule, ButtonModule]
})
export class CardAdvancedDemo3 {}