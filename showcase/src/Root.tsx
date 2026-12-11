import React from 'react';
import {Composition} from 'remotion';
import {Hero} from './Hero';
import {Team} from './Team';
import {Results} from './Results';
export const RemotionRoot: React.FC = () => (<>
  <Composition id="Hero" component={Hero} durationInFrames={150} fps={30} width={1920} height={1080}/>
  <Composition id="Team" component={Team} durationInFrames={180} fps={30} width={1920} height={1080}/>
  <Composition id="Results" component={Results} durationInFrames={180} fps={30} width={1920} height={1080}/>
</>);
