import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Menubar } from 'primeng/menubar';

@Component({
    selector: 'menubar-basic-demo',
    templateUrl: './menu-bar.component.html',
    standalone: true,
    imports: [Menubar]
})
export class MenubarBasicDemo implements OnInit {
    items: MenuItem[] | undefined;

    ngOnInit() {
        this.items = [
            {
                label: 'Inicio',
                icon: 'pi pi-home'
            },
            {
                label: 'Carácteristicas',
                icon: 'pi pi-star'
            },
            {
                label: 'Proyectos',
                icon: 'pi pi-search',
                items: [
                    {
                        label: 'Desarrollo de Software a la Medida',
                        icon: 'pi pi-bolt'
                    },
                    {
                        label: 'Desarrollo Móvil',
                        icon: 'pi pi-server'
                    },
                    {
                        label: 'Soporte a aplicaciones',
                        icon: 'pi pi-pencil'
                    }
                ]
            },
            {
                label: 'Contacto',
                icon: 'pi pi-envelope'
            }
        ]
    }
}