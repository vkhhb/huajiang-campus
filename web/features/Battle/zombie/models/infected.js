export const infected={
 shirt:a=>a.fast?0xa13a2d:0x56496b,
 skin:0x9bb883,
 pose(side,h,t,elbow,hand){
   elbow.set(side*.227,h+.36,-.235);
   hand.set(side*.216,h+.375+side*t*.07,-.512)
 }
};
