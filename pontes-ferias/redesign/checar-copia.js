#!/usr/bin/env node
// Confere uma cópia de segurança do Bora? (bora-copia-AAAA-MM-DD.json) contra o formato do redesign.
// Só lê o arquivo e imprime um resumo; não envia nada para lugar nenhum.
// Uso: node pontes-ferias/redesign/checar-copia.js bora-copia-2026-12-13.json [outra-copia.json]
'use strict';
const fs = require('fs');

// Campos que o redesign guarda no json do grupo (lista SH do index.html), mais os que ele ainda lê do modelo antigo.
const SH = ['cal','fx','fac','pessoas','mapas','bud','po','viagens','known','plans','mv','busy','ex','want','budget','budget2','me','m2','m3','trips','tripsx','desejos'];
const LIDOS = [...SH, 'plan', 'seen', 'seenw', '_salvo'];

function resumo(arq) {
  let o;
  try { o = JSON.parse(fs.readFileSync(arq, 'utf8')); } catch (e) { console.log(`✗ ${arq}: não deu para ler (${e.message})`); return; }
  if (!o || o.app !== 'bora' || !o.estado) { console.log(`✗ ${arq}: não é uma cópia do Bora.`); return; }
  const s = o.estado, ks = Object.keys(s);
  const fora = ks.filter(k => !LIDOS.includes(k));
  const pessoas = Array.isArray(s.pessoas) && s.pessoas.length ? s.pessoas : [{ id: 'eu', nome: s.me || 'Pessoa 1' }, { id: 'kiara', nome: s.m2 || 'Pessoa 2' }];
  const nome = id => (pessoas.find(p => p.id === id) || {}).nome || id;
  // mapas: os guardados no grupo, ou convertidos do modelo antigo (seen + seenw), como o app faz em mapasFrom
  let mapas = s.mapas && typeof s.mapas === 'object' && !Array.isArray(s.mapas) ? s.mapas : null, conv = false;
  if (!mapas) {
    conv = true; mapas = {};
    const ids = w => (w == null || w === 'dois') ? pessoas.map(p => p.id) : Array.isArray(w) ? w : [w];
    (s.seen || []).forEach(c => ids((s.seenw || {})[c]).forEach(id => { (mapas[id] = mapas[id] || []).push(c); }));
  }
  const n = v => Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : 0;
  console.log(`\n=== ${arq}`);
  console.log(`grupo: ${o.grupo || '(aparelho, sem grupo)'} · cópia de ${String(o.quando || '').slice(0, 16).replace('T', ' ')}`);
  console.log(`pessoas: ${pessoas.map(p => p.nome + (p.uid ? ' (com conta)' : '')).join(', ')}`);
  console.log(`viagens no diário: ${n(s.trips)} · planos de pontes: ${n(s.plans)} · lista do grupo: ${n(s.want)} · orçamento: ${s.bud || s.budget ? 'sim' : 'não'}`);
  console.log(`mapas${conv ? ' (convertidos do modelo antigo)' : ''}:`);
  Object.entries(mapas).forEach(([id, l]) => console.log(`  ${nome(id)}: ${l.length} países${l.length ? ' — ' + l.slice(0, 12).join(', ') + (l.length > 12 ? '…' : '') : ''}`));
  if (Array.isArray(o.mapa)) console.log(`mapa pessoal de quem baixou: ${o.mapa.length} países`);
  if (s.desejos) console.log(`desejos pessoais: ${Object.entries(s.desejos).map(([id, l]) => nome(id) + ' ' + n(l)).join(', ')}`);
  console.log(`campos: ${ks.length} · mantidos pelo redesign: ${ks.filter(k => LIDOS.includes(k)).length}`);
  console.log(fora.length ? `⚠ campos que o redesign NÃO lê (seriam descartados ao salvar): ${fora.join(', ')}` : '✓ nenhum campo seria descartado');
}

const args = process.argv.slice(2);
if (!args.length) { console.log('Uso: node pontes-ferias/redesign/checar-copia.js bora-copia-AAAA-MM-DD.json [mais cópias…]'); process.exit(1); }
args.forEach(resumo);
