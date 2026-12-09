'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const classifier=require('../heatmap-dev/theme-classification.js');

test('taxonomy is missing: mock security stays unclassified and inactive',()=>{
 const result=classifier.classifyMockEntry({stock_code:'MOCK-001'});
 assert.equal(result.result_state,'UNCLASSIFIED');
 assert.equal(result.reason_codes[0],'HOLD_TAXONOMY_UNVERIFIED');
 assert.equal(result.active_state,'INACTIVE');
 assert.equal(result.confirmed_sector_id,null);
});
test('unapproved proposal stays unapproved and cannot become an active sector',()=>{
 const result=classifier.classifyMockEntry({
  stock_code:'MOCK-002',r089_final_outcome:'UNAPPROVED_CANDIDATE_PROPOSAL',
  r089_approval_state:'UNAPPROVED',r089_candidate_sector_unapproved:'SYNTHETIC_PROPOSAL'
 });
 assert.equal(result.approval_state,'UNAPPROVED');
 assert.equal(result.candidate_sector_unapproved,'SYNTHETIC_PROPOSAL');
 assert.equal(result.confirmed_sector_id,null);
 assert.equal(result.active_state,'INACTIVE');
});
test('review hold stays unclassified and retains its reason',()=>{
 const result=classifier.classifyMockEntry({
  stock_code:'MOCK-003',r089_final_outcome:'REVIEW_REQUIRED_HOLD',
  r089_approval_state:'NOT_SUBMITTED',r089_hold_reason_code:'SYNTHETIC_HOLD_REASON'
 });
 assert.equal(result.result_state,'UNCLASSIFIED');
 assert.equal(result.hold_reason_code,'SYNTHETIC_HOLD_REASON');
 assert.equal(result.confirmed_sector_id,null);
});
test('release-shaped metadata cannot activate this mock-only classifier',()=>{
 const result=classifier.classifyMockEntry({stock_code:'MOCK-004'},{
  status:'ACTIVE',taxonomy_id:'TAXONOMY-SYNTHETIC',version:'V1_R001',
  sha256:'a'.repeat(64),approval_event_id:'APPROVAL-SYNTHETIC'
 });
 assert.equal(result.reason_codes[0],'MOCK_CLASSIFIER_DISABLED');
 assert.equal(result.active_state,'INACTIVE');
 assert.equal(result.confirmed_sector_id,null);
});
test('batch with unique mock codes is shadow-only and fully accounted',()=>{
 const result=classifier.classifyMockBatch([{stock_code:'MOCK-005'},{stock_code:'MOCK-006'}]);
 assert.equal(result.run_state,'MOCK_SHADOW_ONLY');
 assert.equal(result.scope,'MOCK_FIXTURE_ONLY');
 assert.equal(result.total_count,2);
 assert.deepEqual(result.counts,{UNCLASSIFIED:2});
 assert.equal(result.results.length,2);
});
test('duplicate or missing security code causes whole batch integrity hold',()=>{
 const result=classifier.classifyMockBatch([{stock_code:'MOCK-007'},{stock_code:'MOCK-007'}]);
 assert.equal(result.run_state,'INTEGRITY_HOLD');
 assert.deepEqual(result.results,[]);
});
