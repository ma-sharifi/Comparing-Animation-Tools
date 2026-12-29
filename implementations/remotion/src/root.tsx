import React from 'react';
import { Composition } from 'remotion';
import { PersianEmpire } from './scene';

export const RemotionRoot: React.FC = () => <Composition id="PersianEmpire" component={PersianEmpire} durationInFrames={900} fps={30} width={1920} height={1080} />;
