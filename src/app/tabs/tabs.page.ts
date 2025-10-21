import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Toast } from '@capacitor/toast';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [IonicModule, RouterModule], //  Buraya ekliyoruz
  schemas: [CUSTOM_ELEMENTS_SCHEMA]      
})
export class TabsPage {
  public environmentInjector = inject(EnvironmentInjector);

  constructor() {
  }

  async showToast(tabName: string) {
    await Toast.show({
      text: `${tabName} sekmesine tıklandı!`,
      duration: 'short'
    });
  }
}
