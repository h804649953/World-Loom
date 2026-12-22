import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {WorldLoomCore} from '../src/core.js'

test('Timeline review survives reload, respects links, undo and stale acknowledgement',async t=>{
 const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'loom-review-'))
 t.after(()=>fs.rmSync(dataDir,{recursive:true,force:true}))
 let c=new WorldLoomCore({dataDir})
 const worldId=c.createWorld({title:'Test'}).worldId
 const add=(kind,item)=>c['save'+kind]({worldId,item}).item.id
 const seriesId=add('Series',{title:'A'})
 const chapterId=add('Chapter',{seriesId,title:'B',content:'keep'})
 add('Chapter',{seriesId,title:'C',content:'other'})
 const a=add('Event',{at:1,chapterId,title:'a'}),b=add('Event',{at:1,title:'b'})
 const chapters=()=>c.state().worlds.find(x=>x.id===worldId).chapters
 const ch=()=>chapters()[0]
 c.reorderEvents({worldId,ids:[b,a]})
 c=new WorldLoomCore({dataDir})
 assert.match(ch().timelineReview[0].after,/b → a/)
 assert.ok(!chapters()[1].timelineReview?.length)
 const revision=ch().timelineRevision
 c.reorderEvents({worldId,ids:[a,b]})
 assert.equal(ch().timelineReview.length,0)
 c.saveEvent({worldId,item:{id:a,at:2}})
 const ack=revision=>c.handle('timeline.ack',{worldId,chapterId,revision})
 await assert.rejects(ack(revision))
 await ack(ch().timelineRevision)
 assert.equal(ch().timelineReview.length,0)
 c.historyUndo()
 assert.equal(ch().timelineReview.length,1)
 assert.equal(ch().content,'keep')
})
