import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Services } from './services/services';
import { Contact } from './contact/contact';
import { Gallery } from './gallery/gallery';
import { Help } from './help/help';
import { Pipeexample } from './pipeexample/pipeexample';
import { Example } from './example/example';
import { ExampleTwo } from './example-two/example-two';


export const routes: Routes = [
    {path:"",component:Home},
    {path:"about",component:About},
    {path:"services",component:Services},
    {path:"contact",component:Contact},
    {path:"gallery",component:Gallery},
    {path:"help", component:Help},
    {path:"pipeexample",component:Pipeexample},
    {path:"example",component:Example},
    {path:"example-two",component:ExampleTwo}
        
];
