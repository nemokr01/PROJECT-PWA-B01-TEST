(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.PwaThemeClassifier=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const CANDIDATE='UNAPPROVED_CANDIDATE_PROPOSAL';
 const HOLD='REVIEW_REQUIRED_HOLD';
 const SHA256=/^[a-f0-9]{64}$/i;
 function hasReleaseMetadataShape(release){
  return Boolean(release&&release.status==='ACTIVE'&&
   typeof release.taxonomy_id==='string'&&release.taxonomy_id.trim()&&
   typeof release.version==='string'&&release.version.trim()&&
   typeof release.sha256==='string'&&SHA256.test(release.sha256)&&
   typeof release.approval_event_id==='string'&&release.approval_event_id.trim());
 }
 function classifyMockEntry(input={},taxonomyRelease=null){
  if(!input||typeof input!=='object'||Array.isArray(input))throw new TypeError('입력은 객체여야 합니다');
  const candidate=input.r089_final_outcome===CANDIDATE||input.r089_approval_state==='UNAPPROVED';
  const hold=input.r089_final_outcome===HOLD;
  const candidateLabel=candidate?(input.r089_candidate_sector_unapproved??null):null;
  const holdReason=hold?(input.r089_hold_reason_code??null):null;
  const reason=hasReleaseMetadataShape(taxonomyRelease)?'MOCK_CLASSIFIER_DISABLED':'HOLD_TAXONOMY_UNVERIFIED';
  return Object.freeze({
   security_id:typeof input.stock_code==='string'?input.stock_code:(typeof input.security_id==='string'?input.security_id:null),
   result_state:'UNCLASSIFIED',
   reason_codes:[reason],
   approval_state:candidate?'UNAPPROVED':(typeof input.r089_approval_state==='string'?input.r089_approval_state:'NOT_SUBMITTED'),
   active_state:'INACTIVE',
   confirmed_sector_id:null,
   provisional_sector_id:null,
   candidate_sector_unapproved:candidateLabel,
   hold_reason_code:holdReason,
   personal_choice:'NONE'
  });
 }
 function classifyMockBatch(entries,taxonomyRelease=null){
  if(!Array.isArray(entries))throw new TypeError('입력 목록은 배열이어야 합니다');
  const seen=new Set();
  for(const row of entries){
   const code=typeof row?.stock_code==='string'?row.stock_code.trim():'';
   if(!code||seen.has(code)){
    return Object.freeze({run_state:'INTEGRITY_HOLD',scope:'MOCK_FIXTURE_ONLY',total_count:entries.length,results:[],issue:'MISSING_OR_DUPLICATE_STOCK_CODE'});
   }
   seen.add(code);
  }
  const results=entries.map(row=>classifyMockEntry(row,taxonomyRelease));
  return Object.freeze({run_state:'MOCK_SHADOW_ONLY',scope:'MOCK_FIXTURE_ONLY',total_count:entries.length,counts:{UNCLASSIFIED:results.length},results});
 }
 return Object.freeze({classifyMockEntry,classifyMockBatch,hasReleaseMetadataShape});
});
