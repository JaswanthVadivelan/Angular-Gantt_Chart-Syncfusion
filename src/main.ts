import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('Ngo9BigBOggjHTQxAR8/V1NMaF1cXGFCf1FpRmJGdld5fUVHYVZUTXxaS00DNHVRdkdlWX1fcXRQQ2ddUkd1WEJWYUE=');

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
