import React from 'react';
import {Audio, staticFile} from 'remotion';
import {END, EpisodeView, build} from './engine';
import {SEQ} from './seq';

// Spoiler do Brasil — EP05 completo (composição SPOILER-05). Sem efeitos sonoros (pedido do dono do canal).
const B = build(SEQ);
export const spoiler05EpFrames = Math.ceil(END * 60);
export const Spoiler05Ep: React.FC<{muted?: boolean}> = ({muted}) => (
  <>
    <EpisodeView b={B} />
    {!muted && <Audio src={staticFile('spoiler05/ep_narracao.mp3')} />}
  </>
);
