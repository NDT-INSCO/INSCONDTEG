import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inferTrainingPacks } from '../server/ai/cognitiveArchitecture.js';

test('adaptive training selects NDT and welding playbooks from bilingual questions', () => {
  assert.deepEqual(inferTrainingPacks('اشرح فحص PAUT وعيوب اللحام و PWHT'), [
    'ndt_codes',
    'film_diagnostics',
    'pwht_thermal',
  ]);
});

test('materials questions select the metallurgy and corrosion playbook', () => {
  assert.deepEqual(inferTrainingPacks('اشرح خواص المعادن ومقاومة corrosion'), ['materials_metallurgy']);
});

test('QA/QC and inspection planning select quality and reporting playbooks', () => {
  assert.deepEqual(inferTrainingPacks('Create a QA QC inspection plan with ITP and NCR controls'), [
    'quality_systems',
    'executive_reports',
  ]);
});

test('simulator, academy and community requests select their own playbooks', () => {
  assert.deepEqual(inferTrainingPacks('اشرح المحاكاة'), ['simulation_labs']);
  assert.deepEqual(inferTrainingPacks('Build an academy training lesson'), ['learning_design']);
  assert.deepEqual(inferTrainingPacks('Help with a community discussion post'), ['community_operations']);
});

test('unrelated messages do not receive fabricated engineering playbooks', () => {
  assert.deepEqual(inferTrainingPacks('blue sky and quiet music'), []);
});
