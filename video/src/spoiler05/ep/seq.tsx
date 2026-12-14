import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ACC, GREEN, HEAD, COND, PAPER, Stamp, blurIn, ez, useT} from '../kit';
import {BLUE_T, Big, NO, NOTE_T, Note, Plano, Tag, Tarja, YES, Bg} from './engine';

// Spoiler do Brasil — EP05 completo: a sequência de planos, na ordem da narração (plano de montagem aprovado,
// roteiros/Spoiler_EP05_plano_montagem.md). `at` = começo da frase em que o plano entra.

const V = (v: string, len: number, pos = '50% 50%', from = 0): Bg => ({v, len, pos, from});
const VB = (v: string, len: number, pos = '50% 50%', from = 0): Bg => ({v, len, pos, from, dim: 1.3});
const F = (f: string, pos = '50% 50%'): Bg => ({f, pos});
const PR = (y0: number, y1: number, side: 'l' | 'r' = 'r'): Bg => ({print: [y0, y1], side});
const L = {
  A01: 7.2, A04: 8.78, A05: 8.88, A07: 8.47, A08: 9.375, A12: 8.72, A13: 13.57, A16: 9.78, A34: 20.37, A35: 15.68,
  B01: 14.28, B02: 10.16, B03: 14.6, B04: 19.52, B05: 5.84, B06: 7.97, B07: 11.96, B09: 12.72, B24: 14.64, B26: 16, B27: 16.8,
  B08: 13.03, B25: 14.84, D05: 10.24, D18: 6.97, D21: 15.28,
  C06: 5.04, C08: 7.3, C25: 8.44, C27: 10.24, D03: 5.04, D15: 26.64, D17: 15.52, D23: 16.125,
};

/** Sigla C-I-D-E: cada letra acende na palavra dita. */
const Sigla: React.FC<{times: number[]; from: number; to: number}> = ({times, from, to}) => {
  const t = useT();
  if (t < from - 0.1 || t > to + 0.1) return null;
  const words = ['CONTRIBUIÇÃO', 'INTERVENÇÃO', 'DOMÍNIO', 'ECONÔMICO'];
  const o = Math.min(ez(t, from, 0.5), 1 - ez(t, to - 0.35, 0.3));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', gap: 40, opacity: o}}>
      {'CIDE'.split('').map((l, i) => {
        const on = ez(t, times[i] - 0.05, 0.4);
        const k = ez(t, from + i * 0.12, 0.6);
        return (
          <div key={l} style={{width: 330, textAlign: 'center', opacity: k, filter: blurIn(k, 10), transform: `translateY(${(1 - k) * 40}px)`}}>
            <div style={{margin: '0 auto', width: 200, height: 230, borderRadius: 20, background: on > 0.01 ? ACC : 'rgba(255,255,255,0.95)', border: `6px solid ${on > 0.01 ? ACC : GREEN}`, color: BLUE_T, fontFamily: HEAD, fontSize: 180, lineHeight: 1.3, boxShadow: '0 20px 50px rgba(0,30,80,0.35)'}}>{l}</div>
            <div style={{display: 'inline-block', marginTop: 18, background: 'rgba(255,255,255,0.95)', borderRadius: 10, padding: '4px 16px', fontFamily: COND, fontWeight: 600, fontSize: 38, letterSpacing: 2, color: BLUE_T, opacity: on, filter: blurIn(on, 8)}}>{words[i]}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Cartão do projeto de lei com o carimbo do ajuste fiscal. */
const PL: React.FC<{at: number; stamp: number; to: number}> = ({at, stamp, to}) => {
  const t = useT();
  if (t < at - 0.1 || t > to + 0.1) return null;
  const k = ez(t, at, 0.7);
  const o = 1 - ez(t, to - 0.35, 0.3);
  return (
    <div style={{position: 'absolute', left: 560, top: 140, width: 800, padding: '56px 70px 150px', background: PAPER, borderRadius: 18, borderTop: `14px solid ${GREEN}`, boxShadow: '0 40px 90px rgba(0,30,80,0.4)', opacity: Math.min(1, k * 1.3) * o, filter: blurIn(k, 12), transform: `translateY(${(1 - k) * 60}px)`}}>
      <div style={{fontFamily: COND, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: NOTE_T, whiteSpace: 'nowrap'}}>CÂMARA DOS DEPUTADOS · SENADO FEDERAL</div>
      <div style={{fontFamily: HEAD, fontSize: 92, color: BLUE_T, lineHeight: 1.16, marginTop: 30}}>PROJETO DE LEI</div>
      <div style={{fontFamily: HEAD, fontSize: 130, color: BLUE_T, lineHeight: 1.14, whiteSpace: 'nowrap'}}>6.155/2026</div>
      <div style={{position: 'absolute', right: 60, bottom: 40}}>
        <Stamp at={stamp} size={62} color={GREEN} rot={-8}>
          AJUSTE FISCAL
        </Stamp>
      </div>
    </div>
  );
};

/** Bandeira da França desenhada, para o cartão (nenhuma foto da pasta mostra a francesa sozinha). */
const FR: React.FC<{w?: number}> = ({w = 150}) => (
  <div style={{display: 'flex', width: w, height: w * 0.62, borderRadius: 8, overflow: 'hidden', marginTop: 14, boxShadow: '0 6px 18px rgba(0,30,80,0.25)'}}>
    <div style={{flex: 1, background: '#0055A4'}} />
    <div style={{flex: 1, background: '#FFFFFF'}} />
    <div style={{flex: 1, background: '#EF4135'}} />
  </div>
);

/** Bandeira da Itália desenhada (a pasta não tem foto da Itália). */
const IT: React.FC<{w?: number}> = ({w = 150}) => (
  <div style={{display: 'flex', width: w, height: w * 0.62, borderRadius: 8, overflow: 'hidden', marginTop: 14, boxShadow: '0 6px 18px rgba(0,30,80,0.25)'}}>
    <div style={{flex: 1, background: '#009246'}} />
    <div style={{flex: 1, background: '#FFFFFF'}} />
    <div style={{flex: 1, background: '#CE2B37'}} />
  </div>
);

/** Três colunas de alíquota (Brasil × França × Reino Unido). */
const Aliquotas: React.FC = () => (
  <div style={{display: 'flex', gap: 60, alignItems: 'flex-end'}}>
    {[
      ['BRASIL', '5%', ACC],
      ['FRANÇA', '3%', '#E8EEF8'],
      ['REINO UNIDO', '2%', '#E8EEF8'],
    ].map(([n, v, c]) => (
      <div key={n} style={{textAlign: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 150, lineHeight: 1.15, color: BLUE_T, background: c, padding: '0 24px', borderRadius: 12}}>{v}</div>
        <div style={{fontFamily: COND, fontWeight: 600, fontSize: 34, letterSpacing: 3, color: NOTE_T, marginTop: 8}}>{n}</div>
      </div>
    ))}
  </div>
);

export const SEQ: Plano[] = [
  // ───── 1. O aviso no seu WhatsApp ─────
  {at: 'Seu celular vibra', bg: V('A02.mp4', 6.24, '50% 55%')},
  {at: 'É o Mercado Livre', bg: PR(110, 150), infos: [{at: 'Mercado Livre', pos: 'l', y: 300, hold: true, el: <><Big>MERCADO LIVRE</Big><Tag>NO WHATSAPP</Tag></>}]},
  {at: 'Você abre', bg: V('A35.mp4', L.A35), infos: [{at: 'cupom', el: <Big size={140}>CUPOM?</Big>}, {at: 'aviso contra', key: true, hold: true, el: <><Note>NÃO É CUPOM</Note><Big>UM AVISO CONTRA UM IMPOSTO</Big></>}]},
  {at: '"Quem vende', bg: PR(260, 390), infos: [{at: 'Quem vende', pos: 'l', y: 240, hold: true, el: <><Note>A MENSAGEM</Note><Big size={90}>QUEM VENDE</Big><Big size={90} color={ACC}>VAI GANHAR MENOS</Big></>}, {at: 'Quem compra', pos: 'l', y: 560, hold: true, el: <><Big size={90}>QUEM COMPRA</Big><Big size={90} color={ACC}>VAI PAGAR MAIS</Big></>}]},
  {at: 'O imposto se chama', bg: VB('A08.mp4', L.A08), infos: [{at: 'Cide-Digital', key: true, hold: true, el: <><Note>O NOME DO IMPOSTO</Note><Big size={170} color={ACC}>CIDE-DIGITAL</Big></>}]},
  {at: 'Só que ele', bg: V('D23.mp4', L.D23, '58% 50%'), infos: [{at: 'cobrado de você', pos: 'l', y: 260, hold: true, el: <><Big size={130}>VOCÊ</Big><Tag {...NO}>NÃO É COBRADO</Tag></>}]},
  {at: 'Nem da lojinha', bg: F('A10.jpg', '62% 38%'), infos: [{at: 'lojinha', pos: 'r', y: 260, hold: true, el: <Big size={120}>A LOJINHA</Big>}]},
  {at: 'que te vendeu', bg: V('B03.mp4', L.B03, '45% 50%'), infos: [{at: 'capinha', pos: 'r', y: 260, hold: true, el: <><Big size={110}>QUE VENDEU A CAPINHA</Big><Tag {...NO}>NÃO É COBRADA</Tag></>}]},
  {at: 'É cobrado das', bg: V('A34.mp4', L.A34), infos: [{at: 'gigantes da internet', key: true, hold: true, el: <><Big size={120}>AS GIGANTES DA INTERNET</Big><Tag {...YES}>ESSAS PAGAM</Tag></>}]},
  {at: 'Então por que uma', bg: V('A04.mp4', L.A04, '57% 50%'), infos: [{at: 'recado', hold: true, el: <Big>POR QUE TE MANDARAM ISSO?</Big>}]},
  {at: 'Fui atrás', bg: V('C08.mp4', L.C08, '35% 50%'), infos: [{at: 'Fui atrás', d: 1.6, el: <Big size={130}>FUI ATRÁS</Big>}]},
  {at: 'O Brasil acabou', bg: F('A25.jpg'), src: 'Foto de arquivo: plenário da Câmara · Roque de Sá/Agência Senado (CC BY)', infos: [{at: 'aprovar', hold: true, el: <Tag size={90}>O BRASIL APROVOU</Tag>}]},
  {at: 'A França e', cuts: [['o Reino Unido fizeram', F('C21.jpg')]], bg: F('C23.jpg', '35% 50%'), infos: [{at: 'França', pos: 'l', y: 220, hold: true, el: <><Big size={120}>FRANÇA</Big><FR /></>}, {at: 'Reino Unido', pos: 'r', y: 220, hold: true, el: <><Big size={120}>REINO UNIDO</Big><Tag>ANOS ATRÁS</Tag></>}]},
  {at: 'E lá alguém', bg: V('C25.mp4', L.C25), infos: [{at: 'quem pagou', hold: true, el: <Big>ALGUÉM FOI CONFERIR QUEM PAGOU</Big>}]},
  {at: 'O imposto é das gigantes', bg: F('B16.jpg', '60% 40%'), infos: [{at: 'O imposto', el: <Big>O IMPOSTO É DAS GIGANTES</Big>}, {at: 'mas quem paga', key: true, hold: true, el: <><Big>O IMPOSTO É DAS GIGANTES</Big><Tag size={84}>MAS QUEM PAGA A CONTA NO FINAL?</Tag></>}]},
  {
    at: 'Eu sei como termina',
    bg: F('C23.jpg'),
    infos: [{at: 'Eu sei', d: 1.2, el: <Big size={130}>EU SEI COMO TERMINA.</Big>}],
    over: (t0, t1, at) => <Tarja at={at('termina') + 0.25} until={t1 + 0.6} />,
  },

  // ───── 2. O que o Congresso aprovou ─────
  {
    at: 'Cide quer dizer',
    bg: F('A14.jpg'),
    over: (t0, t1, at) => <Sigla from={t0 + 0.1} to={t1} times={[at('Contribuição'), at('Intervenção'), at('Domínio'), at('Econômico')]} />,
    infos: [{at: 'É um tributo', y: 640, hold: true, el: <Tag {...YES}>TRIBUTO FEDERAL · CRIADO POR LEI</Tag>}],
  },
  {at: 'Essa veio no Projeto', bg: F('A15.jpg'), src: 'PL 6.155/2026 · Câmara dos Deputados e Senado Federal', over: (t0, t1, at) => <PL at={at('Projeto de Lei') - 0.2} stamp={at('ajuste fiscal')} to={t1} />},
  {at: 'O projeto mexe', bg: V('B27.mp4', L.B27, '35% 50%'), infos: [{at: 'imposto dos bancos', el: <><Note>O PROJETO MEXE EM OUTRAS COISAS</Note><Tag {...NO}><span style={{textDecoration: 'line-through', textDecorationColor: ACC, textDecorationThickness: 10}}>IMPOSTO DOS BANCOS</span></Tag></>}, {at: 'Aqui fica', hold: true, el: <><Note>AQUI, SÓ</Note><Big color={ACC}>A PARTE DIGITAL</Big></>}]},
  {at: 'A alíquota é de 5%', bg: VB('A08.mp4', L.A08, '50% 50%', 3), src: 'PL 6.155/2026 (texto aprovado)', infos: [{at: '5%', key: true, el: <><Note>ALÍQUOTA</Note><Big size={230} color={ACC}>5%</Big></>}, {at: 'três coisas', hold: true, el: <><Big size={230} color={ACC}>5%</Big><Note>SOBRE O QUE A EMPRESA FATURA NO BRASIL COM 3 COISAS</Note></>}]},
  {at: 'Anúncio:', bg: V('A07.mp4', L.A07), infos: [{at: 'Anúncio', pos: 'l', y: 240, hold: true, el: <><Tag>1 · ANÚNCIO</Tag><Note>O POST PATROCINADO NO FEED</Note></>}]},
  {at: 'Ou o link', bg: V('B09.mp4', L.B09), infos: [{at: 'topo da busca', pos: 'l', y: 240, hold: true, el: <><Tag>1 · ANÚNCIO</Tag><Note>O LINK NO TOPO DA BUSCA</Note></>}]},
  {at: 'Intermediação:', bg: V('B04.mp4', L.B04, '40% 50%'), infos: [{at: 'Intermediação', pos: 'l', y: 240, hold: true, el: <><Tag>2 · INTERMEDIAÇÃO</Tag><Note>JUNTA QUEM VENDE E QUEM COMPRA E FICA COM UM PEDAÇO</Note></>}]},
  {at: 'E exploração', bg: VB('A08.mp4', L.A08, '50% 50%', 5), infos: [{at: 'dados', pos: 'l', y: 240, hold: true, el: <Tag>3 · DADOS DE USUÁRIOS</Tag>}]},
  {at: 'É o que dizem', bg: F('A19.jpg', '50% 45%'), src: 'Relatos da votação na Câmara · foto de arquivo: Bruno Spada/Câmara dos Deputados (CC BY)', infos: [{at: '9 de dezembro', hold: true, el: <Tag size={84}>CÂMARA · 09/12/2026</Tag>}]},
  {at: 'O imposto não cai', bg: V('A05.mp4', L.A05), infos: [{at: 'não cai', el: <Big>NÃO CAI NO PREÇO DA TELA</Big>}, {at: 'Cai no que', key: true, hold: true, el: <><Big>NÃO CAI NO PREÇO DA TELA</Big><Tag>CAI NO QUE A PLATAFORMA GANHA</Tag></>}]},
  {at: 'E não é qualquer', cuts: [['pelo menos cem', F('A11.jpg', '50% 50%')]], bg: V('A34.mp4', L.A34, '30% 50%', 8), src: 'PL 6.155/2026 (texto aprovado)', infos: [{at: 'setecentos e cinquenta', pos: 'l', y: 220, hold: true, el: <><Note>NO MUNDO</Note><Big color={ACC}>€ 750 MILHÕES</Big></>}, {at: 'cem milhões', pos: 'r', y: 220, hold: true, el: <><Note>NO BRASIL</Note><Big color={ACC}>R$ 100 MILHÕES</Big></>}, {at: 'Tem que bater', y: 560, hold: true, el: <Tag>TEM QUE BATER AS DUAS</Tag>}]},
  {at: 'A loja pequena', bg: F('D22.jpg', '50% 40%'), infos: [{at: 'loja pequena', pos: 'l', y: 220, hold: true, el: <Tag {...NO}>A LOJA PEQUENA</Tag>}]},
  {at: 'o aplicativo novo', bg: F('A06.jpg', '50% 45%'), infos: [{at: 'aplicativo novo', pos: 'l', y: 220, hold: true, el: <Tag {...NO}>O APLICATIVO NOVO</Tag>}]},
  {at: 'startup do seu', bg: V('A12.mp4', L.A12, '50% 50%', 2), infos: [{at: 'startup', pos: 'l', y: 220, hold: true, el: <Tag {...NO}>A STARTUP DO BAIRRO</Tag>}]},
  {at: 'ficam de fora', bg: F('D22.jpg', '35% 55%'), src: 'Cobertura da aprovação no Senado, 10/12/2026', infos: [{at: 'ficam de fora', hold: true, el: <><Note>A LOJA PEQUENA · O APLICATIVO NOVO · A STARTUP</Note><Big size={140}>FICAM DE FORA</Big></>}]},
  {at: 'É imposto de gigante', bg: V('C06.mp4', L.C06), infos: [{at: 'gigante', key: true, hold: true, el: <><Big color={ACC}>IMPOSTO DE GIGANTE</Big><Note>NO PAPEL</Note></>}]},
  {at: 'Os 5% têm', bg: V('B27.mp4', L.B27, '35% 50%', 3), src: 'PL 6.155/2026 (texto aprovado)', infos: [{at: 'desconto', hold: true, el: <Big>DESCONTO DE ATÉ 75%</Big>}]},
  {at: '75% de 5', bg: V('B06.mp4', L.B06), src: 'PL 6.155/2026 (texto aprovado)' + ' · cálculo do canal', infos: [{at: '75% de 5', key: true, hold: true, el: <><Big>5% COM 75% DE DESCONTO</Big><Big size={150} color={ACC}>= 1,25%</Big></>}]},
  {at: 'Pra isso', bg: V('C27.mp4', L.C27), infos: [{at: 'carteira assinada', hold: true, el: <Tag>MUITA GENTE DE CARTEIRA ASSINADA NO BRASIL</Tag>}]},
  {at: 'Quanto é muita', bg: V('A12.mp4', L.A12, '40% 50%'), infos: [{at: 'regulamentação', hold: true, el: <><Big>QUANTO É MUITA GENTE?</Big><Note>A REGULAMENTAÇÃO AINDA VAI DIZER</Note></>}]},
  {at: 'E daí? A mesma', bg: V('D03.mp4', L.D03), infos: [{at: '5% pra uma', pos: 'l', y: 240, hold: true, el: <><Note>UMA EMPRESA</Note><Big size={170}>5%</Big></>}, {at: '1,25% pra outra', pos: 'r', y: 240, hold: true, el: <><Note>OUTRA EMPRESA</Note><Big size={170} color={ACC}>1,25%</Big></>}]},
  {at: 'Quem opera daqui', bg: V('A13.mp4', L.A13, '25% 50%'), infos: [{at: 'conta cheia', hold: true, el: <Tag {...NO}>POUCA GENTE AQUI: CONTA CHEIA (5%)</Tag>}]},
  {at: 'No Congresso', bg: F('A25.jpg'), src: 'Câmara dos Deputados · foto de arquivo: Roque de Sá/Agência Senado (CC BY)', infos: [{at: '361 votos', pos: 'l', y: 220, hold: true, el: <><Note>CÂMARA · 09/12/2026</Note><Big size={170}>361 × 122</Big></>}]},
  {at: 'Senado, 10', bg: F('A22.jpg'), src: 'Senado Federal · foto de arquivo: Jonas Pereira/Agência Senado (CC BY)', infos: [{at: '47 a 25', pos: 'r', y: 220, hold: true, el: <><Note>SENADO · 10/12/2026</Note><Big size={170} color={ACC}>47 × 25</Big></>}]},
  {at: 'O Senado mexeu', bg: F('A14.jpg'), infos: [{at: 'devolveu pra Câmara', el: <Tag>VOLTOU PRA CÂMARA</Tag>}, {at: 'aceitou umas', hold: true, el: <><Tag>VOLTOU PRA CÂMARA</Tag><Note>ACEITOU UMAS MUDANÇAS E REJEITOU OUTRAS</Note></>}]},
  {at: 'Agora está na mesa', bg: F('A15.jpg', '50% 60%'), infos: [{at: 'mesa do presidente', hold: true, el: <Tag>FALTA A SANÇÃO DO PRESIDENTE</Tag>}]},
  {at: 'O prazo pra sancionar', bg: V('D15.mp4', L.D15, '50% 50%', 5), infos: [{at: '4 de janeiro', key: true, hold: true, el: <><Note>PRAZO PRA SANCIONAR</Note><Big color={ACC}>ATÉ 04/01/2027</Big></>}]},
  {at: 'A cobrança começa', cuts: [['Publicou em dezembro', V('D15.mp4', L.D15, '50% 50%', 12)]], bg: V('C25.mp4', L.C25, '50% 50%', 4), infos: [{at: 'quarto mês', el: <><Note>A COBRANÇA COMEÇA NO</Note><Big>1º DIA DO 4º MÊS</Big><Note>DEPOIS QUE A LEI SAI PUBLICADA</Note></>}, {at: 'Publicou em dezembro', pos: 'l', y: 240, hold: true, el: <><Note>PUBLICOU EM DEZEMBRO</Note><Big color={ACC}>ABRIL/2027</Big></>}, {at: 'Escorregou', pos: 'r', y: 240, hold: true, el: <><Note>ESCORREGOU PRA JANEIRO</Note><Big color={ACC}>MAIO/2027</Big></>}]},
  {at: 'E não, isso', src: 'PL 4.675/2025 (Big Techs, Cade) e PL 6.155/2026 (CIDE-Digital)', cuts: [['Aquele fala', F('D09.jpg', '55% 50%')], ['Não cria imposto', F('A14.jpg', '50% 45%')]], bg: V('A04.mp4', L.A04, '57% 50%'), infos: [{at: 'Cade', el: <><Big>NÃO É O PROJETO DO CADE</Big><Note>PL 4.675/2025 · TEMA DO EP03</Note></>}, {at: 'Não cria imposto', hold: true, el: <><Big>NÃO É O PROJETO DO CADE</Big><Tag>AQUELE NÃO CRIA IMPOSTO. ESSE CRIA.</Tag></>}]},
  {at: 'Também não é imposto', bg: F('A17.jpg', '55% 50%'), infos: [{at: 'Pix', key: true, el: <Big>NÃO É IMPOSTO NO PIX</Big>}, {at: 'Banco Central', hold: true, el: <><Big>NÃO É IMPOSTO NO PIX</Big><Tag {...YES}>PAGAMENTOS DO BANCO CENTRAL: FORA</Tag></>}]},
  {at: 'O Pix do pão', bg: V('A16.mp4', L.A16), infos: [{at: 'continua igual', hold: true, el: <Tag {...YES}>O PIX DO PÃO CONTINUA IGUAL</Tag>}]},
  {at: 'Até aqui', src: 'PL 6.155/2026 (texto aprovado)', cuts: [['Só pra quem é grande', V('A34.mp4', L.A34, '40% 50%', 12)], ['com desconto pra quem', V('C27.mp4', L.C27, '50% 50%', 2)]], bg: VB('A08.mp4', L.A08, '50% 50%', 2), infos: [{at: '5% sobre', hold: true, el: <><Big size={170} color={ACC}>5%</Big><Note>ANÚNCIO · INTERMEDIAÇÃO · DADOS · SÓ GIGANTES · DESCONTO POR EMPREGO</Note></>}]},
  {at: 'Ninguém falou', bg: V('A35.mp4', L.A35, '50% 50%', 6), infos: [{at: 'Ninguém falou', el: <Big>NINGUÉM FALOU EM VOCÊ</Big>}, {at: 'Então por que a mensagem', hold: true, el: <><Big>NINGUÉM FALOU EM VOCÊ</Big><Tag>ENTÃO POR QUE A MENSAGEM CHEGOU?</Tag></>}]},

  // ───── 3. Como a conta viaja até o carrinho ─────
  {at: 'Pega uma compra', bg: V('D23.mp4', L.D23, '58% 50%', 4)},
  {at: 'Você põe um fone', bg: V('B01.mp4', L.B01, '36% 50%'), infos: [{at: 'Cem reais', hold: true, el: <Big size={170} color={ACC}>R$ 100</Big>}]},
  {at: 'Num quartinho', bg: V('B26.mp4', L.B26, '30% 50%'), infos: [{at: 'apita', pos: 'r', y: 220, hold: true, el: <Tag>NOVO PEDIDO</Tag>}]},
  {at: 'Ele pega o fone', bg: V('B02.mp4', L.B02, '30% 50%')},
  {at: 'cola a etiqueta', bg: V('B03.mp4', L.B03, '45% 50%')},
  {at: 'Desses cem reais', bg: V('B06.mp4', L.B06, '38% 50%'), infos: [{at: 'comissão', key: true, hold: true, el: <><Note>COMISSÃO DA PLATAFORMA · NO NOSSO EXEMPLO</Note><Big size={170} color={ACC}>R$ 15</Big></>}]},
  {at: 'O resto é do vendedor', bg: V('B04.mp4', L.B04, '40% 50%', 5), infos: [{at: 'O resto', hold: true, el: <><Note>O RESTO FICA COM O VENDEDOR</Note><Big size={140}>R$ 85</Big><Note>ANTES DO FRETE, DA EMBALAGEM E DOS IMPOSTOS DELE</Note></>}]},
  {at: 'A Cide-Digital não pega', bg: F('B22.jpg'), infos: [{at: 'não pega', el: <Tag {...NO}>NÃO PEGA OS R$ 100</Tag>}, {at: 'Pega os quinze', el: <Tag size={90}>PEGA OS R$ 15</Tag>}, {at: '5% de quinze', key: true, hold: true, el: <><Big>5% DE R$ 15</Big><Big size={170} color={ACC}>= R$ 0,75</Big><Note>NO NOSSO EXEMPLO</Note></>}]},
  {at: 'Menos de 1%', bg: V('B01.mp4', L.B01, '36% 50%', 6), infos: [{at: 'Menos de 1%', hold: true, el: <Big>MENOS DE 1% DO PREÇO</Big>}]},
  {at: 'Por isso tem gente', bg: PR(260, 390), infos: [{at: 'exagera', pos: 'l', y: 280, el: <Big>A CAMPANHA EXAGERA?</Big>}, {at: 'faz sentido', pos: 'l', y: 280, hold: true, el: <><Big>A CAMPANHA EXAGERA?</Big><Note>OLHANDO SÓ ESSA CONTA, FAZ SENTIDO</Note></>}]},
  {at: 'Só que setenta', bg: V('B27.mp4', L.B27, '35% 50%'), infos: [{at: 'Alguém paga', key: true, hold: true, el: <Big size={150}>ALGUÉM PAGA</Big>}]},
  {at: 'A plataforma pode engolir', bg: V('A34.mp4', L.A34, '50% 50%', 10), infos: [{at: 'engolir', pos: 'l', y: 220, hold: true, el: <Tag>1 · A PLATAFORMA ENGOLE</Tag>}]},
  {at: 'Pode subir a comissão', bg: V('B26.mp4', L.B26, '30% 50%', 6), infos: [{at: 'paga é o vendedor', pos: 'l', y: 220, hold: true, el: <Tag>2 · O VENDEDOR PAGA</Tag>}]},
  {at: 'E o vendedor pode subir', bg: V('B24.mp4', L.B24, '55% 50%'), infos: [{at: 'Aí é você', pos: 'l', y: 220, hold: true, el: <Tag>3 · VOCÊ PAGA</Tag>}]},
  {at: 'Economista', bg: F('B16.jpg', '60% 40%'), infos: [{at: 'repasse', key: true, hold: true, el: <><Note>ECONOMISTA CHAMA ISSO DE</Note><Big size={200} color={ACC}>REPASSE</Big></>}]},
  {at: 'E o Mercado Livre já disse', cuts: [['vai cobrar mais de quem', V('B26.mp4', L.B26, '30% 50%', 4)]], bg: PR(120, 330), src: 'Campanha do Mercado Livre a partir de 09/12/2026 (e-mail, app e WhatsApp)', infos: [{at: 'vai cobrar mais', pos: 'l', y: 280, hold: true, el: <><Note>A MENSAGEM DIZ</Note><Big>QUEM VENDE VAI GANHAR MENOS</Big><Tag>QUEM COMPRA VAI PAGAR MAIS</Tag></>}]},
  {at: 'Numa nota', src: 'Nota do Mercado Livre citada pela imprensa (dez/2026) · número da empresa', cuts: [['O número é dela', F('B22.jpg', '50% 50%')]], bg: V('C08.mp4', L.C08, '35% 50%'), infos: [{at: 'um bilhão e meio', key: true, el: <><Note>CUSTO A MAIS EM 2027, SEGUNDO A EMPRESA</Note><Big size={160} color={ACC}>ATÉ R$ 1,5 BI</Big></>}, {at: 'O número é dela', hold: true, el: <><Big size={160} color={ACC}>ATÉ R$ 1,5 BI</Big><Tag {...NO}>NÚMERO DA EMPRESA · NINGUÉM DE FORA CONFERIU</Tag></>}]},
  {at: 'Também falou', bg: F('A11.jpg', '45% 50%'), infos: [{at: 'investimento', hold: true, el: <Tag>PODE REVER O INVESTIMENTO NO BRASIL</Tag>}]},
  {at: 'Imagina a planilha', bg: V('B06.mp4', L.B06, '38% 50%'), infos: [{at: 'meio ponto', el: <><Note>COMISSÃO</Note><Big color={ACC}>+0,5 A +1 PONTO</Big></>}, {at: 'margem encolheu', hold: true, el: <Big>A MARGEM ENCOLHEU</Big>}]},
  {at: 'Ele não fatura', cuts: [['Mas paga mesmo', V('B06.mp4', L.B06, '50% 50%', 2)], ['No extrato', F('B18.jpg', '70% 50%')]], bg: V('B04.mp4', L.B04, '40% 50%', 9), infos: [{at: 'Não paga a', el: <Tag {...NO}>NÃO PAGA A CIDE-DIGITAL</Tag>}, {at: 'Mas paga mesmo', key: true, el: <Tag size={84}>MAS PAGA, DENTRO DA COMISSÃO</Tag>}, {at: 'No extrato', hold: true, el: <><Tag size={84}>MAS PAGA, DENTRO DA COMISSÃO</Tag><Note>NO EXTRATO: SÓ A LINHA DA TARIFA, UM POUCO MAIOR</Note></>}]},
  {at: 'Se ele joga tudo', bg: V('B01.mp4', L.B01, '36% 50%', 3), infos: [{at: 'cem reais e setenta', el: <><Note>O FONE VAI PRA (EXEMPLO)</Note><Big size={170} color={ACC}>R$ 100,75</Big></>}, {at: 'Ninguém repara', hold: true, el: <><Big size={170} color={ACC}>R$ 100,75</Big><Note>NINGUÉM REPARA NISSO</Note></>}]},
  {at: 'Numa geladeira', bg: F('B15.jpg', '75% 50%'), infos: [{at: 'três mil reais', el: <Big>GELADEIRA DE R$ 3 MIL</Big>}, {at: 'vinte e dois', key: true, hold: true, el: <><Big>GELADEIRA DE R$ 3 MIL</Big><Tag size={100}>R$ 22,50 DE IMPOSTO</Tag><Note>NÚMERO DE EXEMPLO</Note></>}]},
  {at: 'E no anúncio pago', bg: V('B09.mp4', L.B09, '50% 50%', 4), infos: [{at: 'preço da loja', hold: true, el: <Tag>O ANÚNCIO TAMBÉM VAI PRO PREÇO DA LOJA</Tag>}]},
  {at: 'O problema é repasse', bg: V('C25.mp4', L.C25, '50% 50%', 2), infos: [{at: 'repasse maior', key: true, hold: true, el: <><Big>O PROBLEMA É O REPASSE</Big><Tag size={84}>QUANTO? NO CAPÍTULO 4</Tag></>}]},
  {at: 'Então por que gastar', bg: PR(110, 150, 'l'), infos: [{at: 'WhatsApp', pos: 'r', y: 280, hold: true, el: <Big>POR QUE TE AVISAR?</Big>}]},
  {at: 'Porque imposto', bg: V('A07.mp4', L.A07), infos: [{at: 'ninguém briga', key: true, hold: true, el: <><Big>IMPOSTO QUE NINGUÉM VÊ,</Big><Tag size={84}>NINGUÉM BRIGA CONTRA</Tag></>}]},
  {at: 'Se você acha', bg: F('A19.jpg', '50% 45%'), infos: [{at: 'cobra o deputado', pos: 'l', y: 220, hold: true, el: <Tag>COBRA O DEPUTADO</Tag>}, {at: 'Cobra o senador', pos: 'l', y: 386, hold: true, el: <Tag>COBRA O SENADOR</Tag>}]},
  {at: 'E a empresa nem', cuts: [['Nem que por compra', F('B22.jpg', '40% 50%')]], bg: PR(300, 520), infos: [{at: 'vai pagar mais', pos: 'l', y: 260, el: <><Note>A MENSAGEM DIZ</Note><Big>VOCÊ VAI PAGAR MAIS</Big></>}, {at: 'Não diz que', pos: 'l', y: 260, el: <><Note>NÃO DIZ</Note><Big>QUE É SOBRE A COMISSÃO</Big></>}, {at: 'coisa de centavos', pos: 'l', y: 260, hold: true, el: <><Note>NEM QUE, POR COMPRA,</Note><Big color={ACC}>PODE SER CENTAVOS</Big></>}]},
  {at: 'A mensagem veio', bg: F('B18.jpg', '70% 50%'), infos: [{at: 'e-mail', pos: 'l', y: 200, hold: true, el: <Tag>E-MAIL</Tag>}, {at: 'aplicativo', pos: 'l', y: 366, hold: true, el: <Tag>APLICATIVO</Tag>}, {at: 'pelo WhatsApp', pos: 'l', y: 532, hold: true, el: <Tag>WHATSAPP</Tag>}, {at: 'mesmo dia', pos: 'l', y: 698, hold: true, el: <Note>NO MESMO DIA DA VOTAÇÃO NA CÂMARA (09/12/2026)</Note>}]},
  {at: 'Não tem nada', bg: V('A35.mp4', L.A35, '50% 50%', 5), infos: [{at: 'ilegal', el: <Note>NÃO TEM NADA DE ILEGAL</Note>}, {at: 'tem lado', key: true, hold: true, el: <><Big>A MENSAGEM</Big><Tag size={110}>TEM LADO</Tag></>}]},
  {at: 'Pra saber o que pesa', bg: F('C20.jpg', '50% 45%'), infos: [{at: 'quem já fez antes', hold: true, el: <Big>QUEM JÁ FEZ ANTES?</Big>}]},

  // ───── 4. O spoiler: França e Reino Unido ─────
  {at: 'E é aqui que eu sei', bg: F('C23.jpg'), over: (t0, t1, at) => <Tarja at={t0 + 0.05} rip={at('O Brasil não é o primeiro') - 0.25} until={t1 + 0.4} />},
  {at: 'O Brasil não é o primeiro', cuts: [['Lá o nome', F('C22.jpg', '50% 40%')], ['Os casos mais famosos', F('C23.jpg', '50% 50%')]], bg: F('C20.jpg'), infos: [{at: 'imposto sobre serviços', hold: true, el: <><Note>NA EUROPA</Note><Big>IMPOSTO SOBRE SERVIÇOS DIGITAIS</Big></>}]},
  {at: 'A França criou', bg: F('C23.jpg', '70% 45%'), infos: [{at: '2019', pos: 'l', y: 220, hold: true, el: <><FR w={120} /><Big>FRANÇA · 2019</Big><Tag size={110}>3%</Tag><Note>PUBLICIDADE DIGITAL E INTERMEDIAÇÃO</Note></>}, {at: 'Quase o nosso', pos: 'r', y: 220, hold: true, el: <><Note>BRASIL</Note><Big size={150} color={ACC}>5%</Big></>}]},
  {at: 'O Reino Unido veio', bg: F('C21.jpg'), infos: [{at: '2020', pos: 'l', y: 220, hold: true, el: <><Big>REINO UNIDO · 2020</Big><Tag size={110}>2%</Tag><Note>BUSCA · REDE SOCIAL · MARKETPLACE</Note></>}]},
  {at: 'E a Amazon?', bg: F('A32.jpg', '50% 60%'), infos: [{at: 'Amazon', d: 1.6, el: <Big size={140}>E A AMAZON?</Big>}]},
  {at: 'Na França, em 2019', bg: V('B26.mp4', L.B26, '30% 50%', 12), src: 'Tax Foundation (2019, 2020)', infos: [{at: 'tarifas iam subir', pos: 'l', y: 240, hold: true, el: <><Note>FRANÇA · 2019 · AVISO AOS VENDEDORES</Note><Big>TARIFAS</Big><Tag size={110}>+3%</Tag></>}]},
  {at: 'No Reino Unido, em 2020', bg: F('C22.jpg', '50% 40%'), src: 'Tax Foundation (2019, 2020)', infos: [{at: 'tarifas 2%', pos: 'l', y: 240, hold: true, el: <><Note>REINO UNIDO · 2020</Note><Big>TARIFAS</Big><Tag size={110}>+2%</Tag></>}]},
  {at: 'O imposto era da Amazon', bg: V('A34.mp4', L.A34, '50% 50%', 3), infos: [{at: 'passou pro vendedor', key: true, hold: true, el: <Tag size={84}>A AMAZON PASSOU PRO VENDEDOR</Tag>}]},
  {at: 'O que o Mercado Livre anunciou', bg: PR(120, 330), infos: [{at: 'já tinha acontecido', pos: 'l', y: 280, hold: true, el: <Big>LÁ JÁ TINHA ACONTECIDO</Big>}]},
  {at: 'E o vendedor passou', bg: V('B04.mp4', L.B04, '40% 50%', 8), infos: [{at: 'passou pro cliente', hold: true, el: <Big>E O VENDEDOR PASSOU PRO CLIENTE?</Big>}]},
  {at: 'Por anos', bg: V('D15.mp4', L.D15, '50% 50%', 14), infos: [{at: 'ninguém sabia', hold: true, el: <Big>POR ANOS, NINGUÉM SABIA</Big>}]},
  {at: 'Aí dois economistas', cuts: [['Eles pegaram os preços', F('A32.jpg', '50% 60%')]], bg: V('C08.mp4', L.C08, '35% 50%'), src: 'Langenmayr & Muddasani, "Navigating the Amazon", CESifo WP 12713', infos: [{at: 'dois economistas', el: <><Big>2 ECONOMISTAS</Big><Note>UNIVERSIDADES DA ALEMANHA E DA ÁUSTRIA</Note></>}, {at: '2025', el: <><Big>ESTUDO DE 2025</Big><Note>ATUALIZADO EM MAIO DE 2026</Note></>}, {at: 'preços de produtos', hold: true, el: <Tag>PREÇOS DA AMAZON ANTES E DEPOIS DO IMPOSTO</Tag>}]},
  {at: 'Pega o mesmo produto', bg: F('C16.jpg'), infos: [{at: 'mesmo produto', pos: 'l', y: 220, hold: true, el: <Tag>MESMO PRODUTO</Tag>}]},
  {at: 'Olha a etiqueta', bg: F('C15.jpg'), infos: [{at: 'antes do imposto', pos: 'l', y: 220, hold: true, el: <Tag {...NO}>ANTES</Tag>}, {at: 'e depois', pos: 'r', y: 220, hold: true, el: <Tag>DEPOIS</Tag>}]},
  {at: 'Compara com país', bg: F('C20.jpg'), infos: [{at: 'imposto nenhum', hold: true, el: <Tag {...NO}>PAÍS SEM IMPOSTO NENHUM</Tag>}]},
  {at: 'Subiu só onde', bg: V('B24.mp4', L.B24, '55% 50%', 4), infos: [{at: 'foi o imposto', key: true, hold: true, el: <Big size={150} color={ACC}>FOI O IMPOSTO</Big>}]},
  {at: 'Depois eles foram', cuts: [['Na França na Espanha', F('C23.jpg', '50% 45%')], ['no Reino Unido', F('C21.jpg')], ['os produtos vendidos', V('D03.mp4', L.D03)]], bg: V('C25.mp4', L.C25), src: 'Langenmayr & Muddasani, CESifo WP 12713 (mai/2026)', infos: [{at: 'cerca de 2%', key: true, hold: true, el: <><Note>PREÇO FINAL</Note><Big size={200} color={ACC}>+2%</Big><Note>FRANÇA · ESPANHA · REINO UNIDO (LOGÍSTICA DA AMAZON)</Note></>}]},
  {at: 'E daí? O preço', bg: F('C16.jpg'), infos: [{at: 'passou pro cliente', hold: true, el: <Tag size={84}>O VENDEDOR PASSOU PRO CLIENTE</Tag>}]},
  {at: 'E o cliente pagou mais de um', cuts: [['Os autores resumem', V('C27.mp4', L.C27, '50% 50%', 4)]], bg: F('C13.jpg', '55% 50%'), src: 'Langenmayr & Muddasani, CESifo WP 12713 (mai/2026)', infos: [{at: 'mais de um euro', key: true, el: <><Note>POR € 1 DE IMPOSTO, O CLIENTE PAGOU</Note><Big size={170} color={ACC}>+ DE € 1</Big></>}, {at: 'Mais que o próprio', d: 2.5, el: <><Big size={170} color={ACC}>+ DE € 1</Big><Note>MAIS QUE O PRÓPRIO IMPOSTO</Note></>}, {at: 'parte pequena', hold: true, el: <Tag size={80}>AS GIGANTES FICARAM COM UMA PARTE PEQUENA</Tag>}]},
  {at: 'Como alguém paga', bg: V('B27.mp4', L.B27, '35% 50%', 4), infos: [{at: 'Como alguém', hold: true, el: <Big>COMO ALGUÉM PAGA MAIS QUE O IMPOSTO?</Big>}]},
  {at: 'A plataforma sobe', bg: V('A34.mp4', L.A34, '50% 50%', 14), infos: [{at: 'sobe a taxa', pos: 'l', y: 220, hold: true, el: <Tag>1 · A PLATAFORMA SOBE A TAXA</Tag>}]},
  {at: 'O vendedor não repassa', cuts: [['o preço vai', V('B02.mp4', L.B02, '30% 50%', 4)]], bg: V('B03.mp4', L.B03, '45% 50%', 7), infos: [{at: 'arredondamento', pos: 'l', y: 220, hold: true, el: <><Tag>2 · O PREÇO É ARREDONDADO PRA CIMA</Tag><Note>SEGUNDO OS AUTORES</Note></>}]},
  {at: 'E outras tarifas', bg: V('A34.mp4', L.A34, '50% 50%', 5), infos: [{at: 'subiram junto', pos: 'l', y: 220, hold: true, el: <Tag>3 · OUTRAS TARIFAS SOBEM JUNTO</Tag>}]},
  {at: 'Se quase todo mundo', bg: V('A05.mp4', L.A05), infos: [{at: 'pra onde fugir', hold: true, el: <Big>VOCÊ NÃO TEM PRA ONDE FUGIR</Big>}]},
  {at: 'Esse estudo olhou', bg: V('A05.mp4', L.A05, '50% 50%', 4), infos: [{at: 'Não mede', hold: true, el: <><Tag>ESTUDO: A AMAZON (MARKETPLACE)</Tag><Note>NÃO MEDE ANÚNCIO DO GOOGLE NEM DO INSTAGRAM</Note></>}]},
  {at: 'E teve um país', cuts: [['Lá a Amazon', F('A32.jpg', '50% 60%')], ['Quase não mexeu', V('C25.mp4', L.C25, '50% 50%', 1)]], bg: V('D23.mp4', L.D23, '58% 50%', 12), src: 'Langenmayr & Muddasani, CESifo WP 12713 (mai/2026)', infos: [{at: 'Itália', el: <><Big size={150}>ITÁLIA</Big><IT /></>}, {at: 'fatia menor', hold: true, el: <><Big size={150}>ITÁLIA</Big><Tag {...YES}>AMAZON MENOR → PREÇO QUASE IGUAL</Tag></>}]},
  {at: 'Antes do imposto francês', cuts: [['previu que', V('D23.mp4', L.D23, '58% 50%', 2)], ['nos vendedores', V('B04.mp4', L.B04, '40% 50%', 4)], ['nas plataformas', V('A34.mp4', L.A34, '50% 50%', 3)]], bg: V('C08.mp4', L.C08, '35% 50%', 2), src: 'Estudo Taj (Deloitte), mar/2019, encomendado pela CCIA (empresas de tecnologia)', infos: [{at: 'previu', el: <><Note>PREVISÃO DE 2019</Note><Big>QUEM IA PAGAR?</Big></>}, {at: '55%', pos: 'l', y: 200, hold: true, el: <Tag>55% CONSUMIDOR</Tag>}, {at: '40%', pos: 'l', y: 366, hold: true, el: <Tag {...NO}>40% VENDEDORES</Tag>}, {at: 'Só 5%', pos: 'l', y: 532, hold: true, el: <Tag {...NO}>5% PLATAFORMAS</Tag>}]},
  {at: 'Aquilo era previsão', bg: V('C25.mp4', L.C25, '50% 50%', 3), infos: [{at: 'de quem tinha interesse', el: <Note>ERA PREVISÃO, E DE QUEM TINHA INTERESSE</Note>}, {at: 'deu pior', key: true, hold: true, el: <Big>A MEDIÇÃO DEU PIOR PRO CONSUMIDOR</Big>}]},
  {at: 'Na Europa, o imposto era', cuts: [['Elas passaram', V('B26.mp4', L.B26, '30% 50%', 2)], ['pros clientes', V('D23.mp4', L.D23, '58% 50%', 8)]], bg: F('C20.jpg'), infos: [{at: 'das gigantes', pos: 'l', y: 180, hold: true, el: <Tag {...NO}>GIGANTES</Tag>}, {at: 'pros vendedores', pos: 'l', y: 346, hold: true, el: <Tag {...NO}>→ VENDEDORES</Tag>}, {at: 'pros clientes', pos: 'l', y: 512, hold: true, el: <Tag>→ CLIENTES</Tag>}, {at: 'mais do que o imposto', pos: 'l', y: 678, hold: true, el: <Tag>= MAIS QUE O IMPOSTO</Tag>}]},

  // ───── 5. O Brasil pode ser diferente? ─────
  {at: 'Só que o Brasil', bg: F('A11.jpg', '45% 50%'), infos: [{at: 'não é a França', el: <Big>O BRASIL NÃO É A FRANÇA</Big>}, {at: 'Nem tudo', hold: true, el: <><Big>O BRASIL NÃO É A FRANÇA</Big><Note>TEM COISA QUE PODE MUDAR O FINAL. NEM TUDO A SEU FAVOR</Note></>}]},
  {at: 'Na Europa, a Amazon repassou', bg: V('A34.mp4', L.A34, '50% 50%', 8), infos: [{at: 'porcentagem da venda', pos: 'l', y: 240, hold: true, el: <><Note>EUROPA</Note><Big>% DA VENDA</Big></>}]},
  {at: 'Aqui o imposto bate', bg: V('B06.mp4', L.B06, '38% 50%'), infos: [{at: 'Na comissão', pos: 'r', y: 240, hold: true, el: <><Note>BRASIL</Note><Big color={ACC}>SÓ NA COMISSÃO</Big></>}]},
  {at: 'Com repasse honesto', cuts: [['Aqueles setenta', V('B06.mp4', L.B06, '50% 50%', 2)], ['Pode vir maior', F('B22.jpg', '40% 50%')]], bg: V('B27.mp4', L.B27, '35% 50%', 3), infos: [{at: 'setenta e cinco centavos', el: <><Note>COM REPASSE HONESTO · NO NOSSO EXEMPLO</Note><Big color={ACC}>R$ 0,75 EM R$ 100</Big><Note>5% DE R$ 15 DE COMISSÃO</Note></>}, {at: 'parte de menos', hold: true, el: <Big>PODE VIR MAIOR, MAS PARTE DE MENOS</Big>}]},
  {at: 'E aqui tem briga', bg: V('A05.mp4', L.A05), infos: [{at: 'briga entre', hold: true, el: <Big>BRIGA ENTRE PLATAFORMAS</Big>}]},
  {at: 'Quem vende online', bg: V('B05.mp4', L.B05), infos: [{at: 'Mercado Livre, Shopee', hold: true, el: <><Tag>MERCADO LIVRE · SHOPEE · AMAZON</Tag><Tag>MAGALU · LOJA PRÓPRIA · INSTAGRAM</Tag></>}]},
  {at: 'Se uma sobe demais', bg: V('B26.mp4', L.B26, '30% 50%', 3), infos: [{at: 'muda de casa', hold: true, el: <Tag size={84}>O VENDEDOR MUDA DE CASA</Tag>}]},
  {at: 'E a plataforma pensa', bg: V('B04.mp4', L.B04, '40% 50%', 12), infos: [{at: 'duas vezes', hold: true, el: <Big>A PLATAFORMA PENSA DUAS VEZES</Big>}]},
  {at: 'Lembra da Itália', cuts: [['Isso é pista', V('D15.mp4', L.D15, '50% 50%', 6)]], bg: F('A32.jpg', '40% 55%'), src: 'Langenmayr & Muddasani, CESifo WP 12713 (mai/2026)', infos: [{at: 'segurou o imposto', el: <><Big>ITÁLIA</Big><IT w={120} /><Tag {...YES}>ONDE A AMAZON ERA MENOR, SEGUROU</Tag></>}, {at: 'Isso é pista', hold: true, el: <><Big>É PISTA</Big><Note>SE FUNCIONA AQUI, SÓ QUANDO A COBRANÇA COMEÇAR</Note></>}]},
  {at: 'E tem o desconto', bg: V('C27.mp4', L.C27), infos: [{at: 'desconto', d: 1.6, el: <Big>E TEM O DESCONTO</Big>}]},
  {at: 'Pensa num galpão', bg: V('D03.mp4', L.D03)},
  {at: 'Quem tem esse tanto', bg: V('C06.mp4', L.C06), infos: [{at: '1,25% em vez', key: true, hold: true, el: <><Note>PODE PAGAR (DESCONTO DE ATÉ 75%)</Note><Big size={170} color={ACC}>1,25%</Big><Note>EM VEZ DE 5%</Note></>}]},
  {at: 'Se as plataformas conseguirem', cuts: [['Mas os critérios', F('A15.jpg', '50% 60%')]], bg: V('C27.mp4', L.C27, '50% 50%', 4), infos: [{at: 'um quarto', el: <Big>¼ DO QUE A MENSAGEM DÁ A ENTENDER</Big>}, {at: 'critérios', hold: true, el: <Tag {...NO}>OS CRITÉRIOS AINDA NÃO SAÍRAM</Tag>}]},
  {at: 'O que joga contra', bg: F('B16.jpg', '60% 40%'), infos: [{at: 'tamanho', hold: true, el: <Big>O QUE JOGA CONTRA: O TAMANHO</Big>}]},
  {at: '5% é mais que', bg: V('B06.mp4', L.B06, '50% 50%', 5), infos: [{at: '5% é mais', hold: true, el: <Aliquotas />}]},
  {at: 'Lá, com 2 ou 3%', cuts: [['Aqui, com 5', F('B22.jpg', '60% 50%')]], bg: F('C13.jpg', '55% 50%'), infos: [{at: 'pagou mais que o imposto', el: <Note>LÁ, COM 2 OU 3%, O CLIENTE PAGOU MAIS QUE O IMPOSTO</Note>}, {at: 'Aqui, com 5', key: true, hold: true, el: <Big color={ACC}>AQUI, COM 5%, O REPASSE PODE SER MAIOR</Big>}]},
  {at: 'Pode sair mais barato', bg: V('D23.mp4', L.D23, '58% 50%', 8), infos: [{at: 'mais barato', el: <Big>PODE SAIR MAIS BARATO QUE NA EUROPA</Big>}, {at: 'Esse "se"', hold: true, el: <Tag {...NO}>ESSE "SE" AINDA NÃO ACONTECEU</Tag>}]},
  {at: 'E tem coisa que nem', bg: F('A14.jpg'), infos: [{at: 'nem o governo sabe', hold: true, el: <Big>NEM O GOVERNO SABE</Big>}]},
  {at: 'Quanto cada empresa', cuts: [['A comissão pode', V('B26.mp4', L.B26, '30% 50%', 8)], ['E alguém ainda', F('A15.jpg', '50% 60%')]], bg: V('B27.mp4', L.B27, '35% 50%', 8), infos: [{at: 'depende do desconto', pos: 'l', y: 150, hold: true, el: <Tag>? QUANTO CADA UMA PAGA</Tag>}, {at: 'de uma vez', pos: 'l', y: 340, hold: true, el: <Tag>? DE UMA VEZ OU AOS POUCOS</Tag>}, {at: 'Justiça', pos: 'l', y: 590, hold: true, el: <Tag>? JUSTIÇA ANTES DA COBRANÇA</Tag>}]},
  {at: 'O que a gente tem', bg: F('C20.jpg'), infos: [{at: 'pista forte', hold: true, el: <><Big>PISTA FORTE</Big><Tag {...NO}>NÃO SENTENÇA</Tag></>}]},

  // ───── 6. Quem ganha e quem perde ─────
  {at: 'Quem ganha e quem perde', bg: V('D23.mp4', L.D23, '58% 50%'), infos: [{at: 'Sem torcida', hold: true, el: <><Big>QUEM GANHA · QUEM PERDE</Big><Note>SEM TORCIDA</Note></>}]},
  {at: 'Quem defende', bg: VB('A08.mp4', L.A08), infos: [{at: 'Quem defende', pos: 'l', y: 200, hold: true, el: <Tag {...YES}>QUEM DEFENDE</Tag>}, {at: 'faturam muito', pos: 'l', y: 366, hold: true, el: <Note>AS GIGANTES DIGITAIS FATURAM MUITO NO BRASIL</Note>}]},
  {at: 'Muitas têm sede', cuts: [['Cobrar sobre a receita', F('B22.jpg', '50% 50%')], ['premia quem gera', V('C27.mp4', L.C27)]], bg: V('C08.mp4', L.C08, '35% 50%'), infos: [{at: 'sede lá fora', pos: 'l', y: 200, hold: true, el: <><Tag {...YES}>QUEM DEFENDE DIZ</Tag><Big>SEDE LÁ FORA, POUCO IMPOSTO AQUI</Big></>}, {at: 'premia quem gera', pos: 'l', y: 745, hold: true, el: <Note>O DESCONTO PREMIA QUEM GERA EMPREGO NO PAÍS</Note>}]},
  {at: 'Do outro lado', cuts: [['Cobra até', {f: 'D07.jpg', pos: '50% 50%', z: [1.0, 1.22]}], ['E no fim escorre', V('D21.mp4', L.D21, '50% 50%', 2)]], bg: V('B27.mp4', L.B27, '35% 50%'), infos: [{at: 'Do outro lado', pos: 'r', y: 200, hold: true, el: <Tag {...NO}>QUEM CRITICA</Tag>}, {at: 'não o lucro', pos: 'r', y: 366, hold: true, el: <Big>PEGA A RECEITA, NÃO O LUCRO</Big>}, {at: 'escorre até', pos: 'r', y: 660, hold: true, el: <Note>E ESCORRE ATÉ O VENDEDOR E O CLIENTE</Note>}]},
  {at: 'Quem resolve', bg: V('B03.mp4', L.B03, '45% 50%', 2), infos: [{at: 'repasse', key: true, hold: true, el: <><Big>QUEM RESOLVE:</Big><Tag size={110}>O REPASSE</Tag></>}]},
  {at: 'Quem ganha primeiro', cuts: [['caixa federal', V('A13.mp4', L.A13, '50% 50%', 6)]], bg: {f: 'A15.jpg', pos: '50% 50%', z: [1.0, 1.2]}, infos: [{at: 'governo', pos: 'l', y: 200, hold: true, el: <Tag {...YES}>GANHA · O GOVERNO</Tag>}, {at: 'caixa federal', pos: 'l', y: 366, hold: true, el: <Note>CAIXA FEDERAL A PARTIR DE 2027 · AJUSTE FISCAL</Note>}]},
  {at: 'Pode ganhar também', src: 'PL 6.155/2026 (texto aprovado)', cuts: [['Com o desconto paga', V('A13.mp4', L.A13, '50% 50%', 2)]], bg: V('C06.mp4', L.C06), infos: [{at: 'emprega muita gente', pos: 'l', y: 200, hold: true, el: <Tag {...YES}>GANHA · QUEM EMPREGA AQUI</Tag>}, {at: 'paga 1,25%', pos: 'l', y: 440, hold: true, el: <Big>1,25% × 5%</Big>}]},
  {at: 'Isso pode virar', bg: V('A13.mp4', L.A13, '25% 50%'), infos: [{at: 'preço mais baixo', pos: 'r', y: 200, hold: true, el: <Note>PREÇO MAIS BAIXO NA VITRINE</Note>}, {at: 'vaga aberta', pos: 'r', y: 308, hold: true, el: <Note>OU VAGA ABERTA AQUI</Note>}]},
  {at: 'E a loja que vende', bg: F('D07.jpg', '55% 40%'), infos: [{at: 'conta própria', pos: 'l', y: 200, hold: true, el: <Tag {...YES}>GANHA · QUEM VENDE POR FORA</Tag>}, {at: 'o balcão', pos: 'l', y: 440, hold: true, el: <Note>SITE · WHATSAPP · INSTAGRAM · BALCÃO</Note>}]},
  {at: 'Se a comissão do marketplace', bg: F('D22.jpg', '50% 40%'), infos: [{at: 'mais barato', hold: true, el: <Big>VENDER POR FORA FICA MAIS BARATO</Big>}]},
  {at: 'Quem perde primeiro', bg: V('A34.mp4', L.A34, '50% 50%', 12), infos: [{at: 'plataformas grandes', pos: 'l', y: 200, hold: true, el: <Tag {...NO}>PERDE · AS PLATAFORMAS GRANDES</Tag>}, {at: 'isso é certo', pos: 'l', y: 366, hold: true, el: <Note>NA MARGEM, PELO MENOS NO COMEÇO</Note>}]},
  {at: 'Depois, o vendedor', bg: V('B05.mp4', L.B05), infos: [{at: 'vendedor pequeno', pos: 'l', y: 200, hold: true, el: <Tag {...NO}>PERDE · O VENDEDOR PEQUENO</Tag>}, {at: 'elo mais fraco', pos: 'l', y: 366, hold: true, el: <Note>O ELO MAIS FRACO</Note>}]},
  {at: 'Ele não negocia', bg: V('B26.mp4', L.B26, '30% 50%', 9), infos: [{at: 'Aceita', hold: true, el: <Big>ACEITA A COMISSÃO QUE VIER</Big>}]},
  {at: 'E está na mesma página', bg: V('A05.mp4', L.A05, '50% 50%', 2), infos: [{at: 'lado a lado', hold: true, el: <Note>MILHARES DE VENDEDORES, O MESMO PRODUTO LADO A LADO</Note>}]},
  {at: 'Subiu o preço, perde', bg: V('B24.mp4', L.B24, '55% 50%'), infos: [{at: 'perde a venda', pos: 'l', y: 220, hold: true, el: <><Note>SUBIU O PREÇO</Note><Tag {...NO}>PERDE A VENDA</Tag></>}, {at: 'perde a margem', pos: 'r', y: 220, hold: true, el: <><Note>SEGUROU</Note><Tag {...NO}>PERDE A MARGEM</Tag></>}]},
  {at: 'E no fim da fila', bg: V('B07.mp4', L.B07, '30% 50%'), infos: [{at: 'quem compra', key: true, pos: 'l', y: 200, hold: true, el: <Tag>PERDE · QUEM COMPRA</Tag>}]},
  {at: 'Se o Brasil repetir', bg: V('D17.mp4', L.D17, '40% 50%'), infos: [{at: 'Centavos por pedido', hold: true, el: <><Big>CENTAVOS POR PEDIDO</Big><Note>POUCOS REAIS NUMA COMPRA MAIOR</Note></>}]},
  {at: 'Mas é você pagando', bg: F('D25.jpg', '55% 50%'), infos: [{at: 'seu nome', el: <Big>UM IMPOSTO QUE NÃO TEM O SEU NOME</Big>}, {at: 'nota fiscal', hold: true, el: <><Big>UM IMPOSTO QUE NÃO TEM O SEU NOME</Big><Tag>E NÃO APARECE NA NOTA FISCAL</Tag></>}]},
  {at: 'Tem mais gente', cuts: [['Segundo a cobertura', F('A19.jpg', '50% 45%')], ['A loja de aplicativos fica', F('A06.jpg', '50% 45%')], ['Se ela repassar', V('A12.mp4', L.A12, '50% 50%', 4)], ['Depois você que paga', V('A16.mp4', L.A16, '50% 50%', 2)]], bg: F('D09.jpg', '55% 50%'), src: 'Cobertura da votação na Câmara (09/12/2026)', infos: [{at: 'lojas de aplicativos', el: <Big>LOJAS DE APLICATIVOS</Big>}, {at: 'também entram', el: <><Big>LOJAS DE APLICATIVOS</Big><Tag>TAMBÉM ENTRAM NA REGRA</Tag></>}, {at: 'É intermediação', el: <Note>UM PEDAÇO DE CADA APP E DE CADA ASSINATURA = INTERMEDIAÇÃO</Note>}, {at: 'desenvolvedor sente', hold: true, el: <><Tag {...NO}>1 · O DESENVOLVEDOR</Tag><Tag {...NO}>2 · VOCÊ, NA ASSINATURA</Tag></>}]},
  {at: 'O que não muda', bg: F('A17.jpg', '55% 50%'), infos: [{at: 'seu Pix', hold: true, el: <><Tag {...YES}>NÃO MUDA</Tag><Big>PIX E BANCO DIGITAL (PAGAMENTO)</Big><Note>OPERAÇÕES REGULADAS PELO BANCO CENTRAL</Note></>}]},

  // ───── 7. Veredito: quem paga no final ─────
  {at: '5% sobre o que as gigantes', bg: VB('A08.mp4', L.A08, '50% 50%', 4), infos: [{at: 'gigantes', hold: true, el: <><Big size={180} color={ACC}>5%</Big><Note>ANÚNCIO · INTERMEDIAÇÃO · DADOS</Note></>}]},
  {at: 'Na compra de cem', bg: V('B27.mp4', L.B27, '35% 50%', 6), src: 'Exemplo do canal: 5% sobre R$ 15 de comissão', infos: [{at: 'setenta e cinco', hold: true, el: <><Note>NO NOSSO EXEMPLO</Note><Big>R$ 100</Big><Big size={150} color={ACC}>= R$ 0,75</Big><Note>5% DE R$ 15 DE COMISSÃO</Note></>}]},
  {at: 'O Mercado Livre já disse que vai', bg: PR(120, 330), src: 'Mensagem do Mercado Livre no WhatsApp (09/12/2026)', infos: [{at: 'cobrar mais', pos: 'l', y: 280, hold: true, el: <><Note>A MENSAGEM DIZ</Note><Big>QUEM VENDE VAI GANHAR MENOS</Big><Tag>QUEM COMPRA VAI PAGAR MAIS</Tag></>}]},
  {at: 'Na Europa, a Amazon fez isso', bg: F('C13.jpg', '35% 50%'), src: 'Langenmayr & Muddasani, CESifo WP 12713 (mai/2026)', infos: [{at: 'mais de um euro', key: true, hold: true, el: <><Big color={ACC}>+ DE € 1</Big><Note>PAGO PELO CLIENTE POR € 1 DE IMPOSTO</Note></>}]},
  {at: 'O Brasil tem base menor', bg: F('A11.jpg', '45% 50%'), infos: [{at: 'base menor', pos: 'l', y: 180, hold: true, el: <Tag {...YES}>BASE MENOR</Tag>}, {at: 'mais concorrência', pos: 'l', y: 346, hold: true, el: <Tag {...YES}>MAIS CONCORRÊNCIA</Tag>}, {at: 'desconto por emprego', pos: 'l', y: 512, hold: true, el: <Tag {...YES}>DESCONTO POR EMPREGO</Tag>}, {at: 'alíquota é maior', pos: 'l', y: 678, hold: true, el: <Tag {...NO}>MAS A ALÍQUOTA É MAIOR</Tag>}]},
  {at: 'A pergunta do começo', bg: V('C25.mp4', L.C25), infos: [{at: 'quem paga a conta', key: true, hold: true, el: <><Big>O IMPOSTO É DAS GIGANTES</Big><Tag size={84}>MAS QUEM PAGA A CONTA NO FINAL?</Tag></>}]},
  {at: 'O imposto é das gigantes, isso', cuts: [['se o Brasil repetir', F('C20.jpg', '50% 45%')], ['Aos poucos centavos', F('B22.jpg', '50% 50%')], ['pelo que mediram', F('C13.jpg', '55% 50%')]], bg: V('D23.mp4', L.D23, '58% 50%'), infos: [{at: 'quem compra', key: true, el: <><Big>QUEM PAGA A CONTA:</Big><Tag size={110}>QUEM COMPRA</Tag></>}, {at: 'Aos poucos', el: <Note>CENTAVOS NAS COMPRAS PEQUENAS · ALGUNS REAIS NAS GRANDES</Note>}, {at: 'pode passar', hold: true, el: <Big color={ACC}>PODE PASSAR DO TAMANHO DO IMPOSTO</Big>}]},
  {at: 'E a mensagem do Mercado Livre?', cuts: [['nem que por compra', F('B22.jpg', '60% 50%')], ['se você reclamar', F('A15.jpg', '50% 60%')]], bg: PR(110, 150), infos: [{at: 'É verdade', pos: 'l', y: 240, el: <><Note>VERDADE</Note><Big size={90}>A CONTA TENDE A CHEGAR EM VOCÊ</Big></>}, {at: 'Mas ela não contou', pos: 'l', y: 240, el: <><Note>NÃO CONTOU</Note><Big size={90}>É SOBRE A COMISSÃO</Big><Big size={90} color={ACC}>PODE SER POUCO</Big></>}, {at: 'conta política', pos: 'l', y: 240, hold: true, el: <><Note>CONTA POLÍTICA</Note><Big size={90}>O CONGRESSO</Big><Tag {...NO}>NÃO A EMPRESA</Tag></>}]},
  {at: 'O veredito', cuts: [['pelo caminho da comissão', V('B26.mp4', L.B26, '30% 50%', 10)], ['A não ser que a concorrência', F('D09.jpg', '55% 50%')], ['E isso a gente', V('D15.mp4', L.D15, '50% 50%', 18)]], bg: V('D23.mp4', L.D23, '58% 50%', 6), infos: [{at: 'O veredito', d: 1.5, el: <Big size={150}>O VEREDITO</Big>}, {at: 'Mas quem paga', key: true, el: <><Big>QUEM PAGA A CONTA NO FINAL:</Big><Tag size={110}>O CONSUMIDOR</Tag><Note>PELO CAMINHO DA COMISSÃO DO VENDEDOR</Note></>}, {at: 'A não ser', el: <><Big>A NÃO SER QUE</Big><Tag {...YES}>A CONCORRÊNCIA SEGURE O REPASSE</Tag></>}, {at: 'E isso a gente', hold: true, el: <Note>A GENTE DESCOBRE QUANDO A COBRANÇA COMEÇAR</Note>}]},

  // ───── 8. Três sinais pra assistir ─────
  {at: 'Pra você não depender', bg: V('A04.mp4', L.A04, '57% 50%'), infos: [{at: 'três sinais', hold: true, el: <><Big size={160} color={ACC}>3 SINAIS</Big><Note>SE APARECEREM, O BRASIL ESTÁ REPETINDO A EUROPA</Note></>}]},
  {at: 'Sinal um', cuts: [['Olha o aviso', F('B18.jpg', '70% 50%')], ['Subiu mais ou menos', V('B06.mp4', L.B06)]], bg: V('B27.mp4', L.B27, '35% 50%'), infos: [{at: 'Sinal um', pos: 'l', y: 180, hold: true, el: <><Note>SINAL 1</Note><Big>A TABELA DE COMISSÕES</Big></>}, {at: 'Subiu mais ou menos', pos: 'l', y: 590, el: <Tag>SUBIU ≈ O IMPOSTO</Tag>}, {at: 'Subiu bem mais', pos: 'l', y: 590, hold: true, el: <Tag {...NO}>SUBIU BEM MAIS: REPASSE COM SOBRA</Tag>}]},
  {at: 'Sinal dois', src: 'PL 6.155/2026 (texto aprovado)', cuts: [['Mas quem define', F('A15.jpg', '50% 60%')], ['Se o critério for fácil', V('A13.mp4', L.A13, '50% 50%', 5)]], bg: V('C27.mp4', L.C27), infos: [{at: 'Sinal dois', pos: 'l', y: 180, hold: true, el: <><Note>SINAL 2</Note><Big>A REGRA DO DESCONTO</Big></>}, {at: '1,25%', pos: 'l', y: 590, hold: true, el: <Tag {...YES}>MUITA GENTE DE CARTEIRA: 1,25%</Tag>}, {at: 'Se o critério', pos: 'l', y: 790, hold: true, el: <Note>CRITÉRIO FÁCIL: ¼ DA CONTA · DIFÍCIL: FICA NOS 5%</Note>}]},
  {at: 'Sinal três', bg: V('C25.mp4', L.C25, '50% 50%', 6), infos: [{at: 'Sinal três', pos: 'l', y: 180, hold: true, el: <><Note>SINAL 3</Note><Big>O PREÇO DA MESMA COISA</Big></>}, {at: 'três produtos', pos: 'l', y: 590, hold: true, el: <Tag>3 PRODUTOS QUE VOCÊ SEMPRE COMPRA</Tag>}]},
  {at: 'Anota o preço', bg: V('D15.mp4', L.D15, '50% 50%', 4), infos: [{at: 'março de 2027', pos: 'l', y: 220, hold: true, el: <><Note>ANOTA</Note><Big color={ACC}>MARÇO/2027</Big></>}, {at: 'em maio', pos: 'r', y: 220, hold: true, el: <><Note>OLHA DE NOVO</Note><Big color={ACC}>MAIO</Big></>}]},
  {at: 'Subiu tudo junto', src: 'Langenmayr & Muddasani, CESifo WP 12713 (mai/2026)', cuts: [['Foi assim que os pesquisadores', V('C08.mp4', L.C08, '35% 50%', 2)], ['Só que no seu carrinho', V('D23.mp4', L.D23, '58% 50%', 10)]], bg: V('B24.mp4', L.B24, '55% 50%', 2), infos: [{at: 'repasse ao vivo', key: true, el: <Big color={ACC}>É O REPASSE AO VIVO</Big>}, {at: 'Foi assim', hold: true, el: <><Big color={ACC}>É O REPASSE AO VIVO</Big><Note>FOI ASSIM QUE MEDIRAM A AMAZON. SÓ QUE NO SEU CARRINHO</Note></>}]},

  // ───── 9. A ou B ─────
  {at: 'Agora é com você', cuts: [['a conta chega no seu', V('D17.mp4', L.D17, '50% 50%', 4)], ['as plataformas engolem', V('A34.mp4', L.A34, '50% 50%', 6)], ['Comenta A ou B', V('A35.mp4', L.A35, '50% 50%', 8)]], bg: V('A35.mp4', L.A35), infos: [{at: 'o que vai acontecer', el: <Big>QUANDO A COBRANÇA COMEÇAR, O QUE VAI ACONTECER?</Big>}, {at: 'A: a conta', pos: 'l', y: 220, hold: true, el: <><Tag size={90}>A</Tag><Big size={80}>A CONTA CHEGA NO SEU CARRINHO</Big></>}, {at: 'B: as plataformas', pos: 'r', y: 220, hold: true, el: <><Tag size={90} {...YES}>B</Tag><Big size={80}>AS PLATAFORMAS ENGOLEM</Big></>}, {at: 'Comenta A ou B', y: 620, key: true, hold: true, el: <Big color={ACC}>COMENTA A OU B</Big>}]},
  {at: 'E se a mensagem do Mercado', bg: PR(110, 150), infos: [{at: 'conta aqui', pos: 'l', y: 280, hold: true, el: <><Big>RECEBEU A MENSAGEM?</Big><Tag>CONTA AQUI O QUE ELA DIZIA</Tag></>}]},
  {at: 'Eu sou o Spoiler', bg: F('C23.jpg'), infos: [{at: 'O Brasil discute', el: <><Big>O BRASIL DISCUTE.</Big><Big color={ACC}>OUTRO PAÍS JÁ VIVEU.</Big></>}, {at: 'E eu sei como termina', hold: true, el: <Big size={130}>E EU SEI COMO TERMINA.</Big>}]},
];

export {AbsoluteFill};
