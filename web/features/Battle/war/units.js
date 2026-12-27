import {drawDrone} from './models/drone.js?v=f0dc1074c039';
import {drawArmour} from './models/armour.js?v=a4bc8978a3ac';

export function drawUnit(a,time,eye,box){
 if(a.air)drawDrone(a,time,eye,box);
 else if(a.vehicle)drawArmour(a,time,eye,box)
}
