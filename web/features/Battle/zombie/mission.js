import {story} from './story.js?v=3ef20c9bbc60';
import {look} from './look.js?v=d6c6f9a62d1a';
import {infected} from './models/infected.js?v=7e41fb1cc645';
import {periods,survival} from './survival.js?v=ca3709f6cd63';

export const zombie={
 appearance:infected,look,story,name:'暮色求生',periods,survival,meter:'生命',anchor:false,
 enemy(run){
  const fast=run.wave>0 && run.spawn%(run.wave===2?3:5)===1;
  return {enemy:'zombie',air:false,hp:fast?44:55,range:fast?14:11,speed:fast?2.52:1.38,reach:1.26,damage:fast?7:5,fast}
 }
};