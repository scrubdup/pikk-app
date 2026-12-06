import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage={values:new Map(),getItem(k){return this.values.get(k)??null},setItem(k,v){this.values.set(k,String(v))}};
const {setState,getActiveMultiGuest,startMultiGuest,inviteGuest,acceptGuest,declineGuest,removeGuest,listDemoMultiGuestContacts,MG_MAX_GUESTS}=await import('../src/store.js');
test('local stage supports 20 guests plus host and rejects overflow, duplicate and declined invites',()=>{
 setState({user:{id:'capacity-owner',username:'Capacity Host',following:[]},multiGuest:{active:null,history:[]}});
 assert.equal(MG_MAX_GUESTS,20);
 assert.equal(startMultiGuest('Capacity test').session.maxGuests,20);
 const contacts=listDemoMultiGuestContacts();
 assert.ok(contacts.length>=21);
 for(const contact of contacts.slice(0,20)){assert.ok(inviteGuest(contact.id).guest);assert.equal(acceptGuest(contact.id).guest.status,'joined');}
 assert.equal(inviteGuest(contacts[20].id).error,'full');
 assert.equal(inviteGuest(contacts[0].id).error,'already_invited');
 const current=getActiveMultiGuest();
 assert.equal(current.guests.filter(g=>g.status==='joined').length,20);
 assert.equal(Math.round(Object.values(current.giftSplit.shares).reduce((a,b)=>a+b,0)*100),10000);
 assert.ok(removeGuest(contacts[0].id).session);
 assert.ok(inviteGuest(contacts[20].id).guest);
 assert.ok(declineGuest(contacts[20].id).session);
 assert.equal(acceptGuest(contacts[20].id).error,'not_invited');
});
