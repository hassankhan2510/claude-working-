import whisper,json,glob,sys
m=whisper.load_model(sys.argv[1])
out={}
for f in sorted(glob.glob('audio/c*.wav')):
    r=m.transcribe(f,language='ur',word_timestamps=True,temperature=0,condition_on_previous_text=False,initial_prompt='Cohort Zero, MoU, AI, deep tech.')
    out[f]=[{'s':round(s['start'],2),'e':round(s['end'],2),'t':s['text'],'w':[(round(w['start'],2),round(w['end'],2),w['word']) for w in s.get('words',[])]} for s in r['segments']]
    print('==',f);[print(s['s'],s['e'],s['t']) for s in out[f]];sys.stdout.flush()
json.dump(out,open('transcript-'+sys.argv[1]+'.json','w'),ensure_ascii=False,indent=1)
