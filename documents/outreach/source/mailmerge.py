import csv,re
from data import EMERGING,ESTABLISHED
exec(open('build.py').read().split('rows=[]')[0].split('from data import')[1].split('\n',1)[1])  # load OPEN_E, OPEN_B, msg
SITES={"Tilion":"tilion.com","Boat":"boat.dev","Boxes.dev":"boxes.dev","Context.dev":"context.dev",
"Fireworks AI":"fireworks.ai","Together AI":"together.ai","OpenRouter":"openrouter.ai","DeepInfra":"deepinfra.com","Hyperbolic":"hyperbolic.xyz","Baseten":"baseten.co","Modal":"modal.com","fal":"fal.ai","Mistral AI":"mistral.ai","ElevenLabs":"elevenlabs.io","Cartesia":"cartesia.ai","Deepgram":"deepgram.com","AssemblyAI":"assemblyai.com","Vapi":"vapi.ai","LiveKit":"livekit.io","Exa":"exa.ai","Tavily":"tavily.com","Firecrawl":"firecrawl.dev","Browserbase":"browserbase.com","E2B":"e2b.dev","Composio":"composio.dev","Mem0":"mem0.ai","CrewAI":"crewai.com","Mastra":"mastra.ai","Supabase":"supabase.com","Convex":"convex.dev","Railway":"railway.com","Qdrant":"qdrant.tech","Weaviate":"weaviate.io","Trigger.dev":"trigger.dev"}
rows=[]
for part,lst,early in (("A",EMERGING,True),("B",ESTABLISHED,False)):
  for i,(c,who,g,h,t,a) in enumerate(lst):
    body=msg(i,c,who,g,h,t,a,early)
    body=body.replace("[Founder's first name]","{{FirstName}}")
    if who!="Founder": body=body.replace(f"Hi {who.split()[0]},","Hi {{FirstName}},")
    body=body.replace("Hassan Khan\nFounder, Cohort Zero","Hassan Khan\nFounder, Cohort Zero\ncohortzero.co@gmail.com | Islamabad, Pakistan\n\nIf this isn't relevant for you, just reply \"no thanks\" and I won't follow up.")
    site=SITES.get(c,"")
    where="Company YC page (ycombinator.com/companies) or website contact page" if early else "Website: Partners / Community / Contact page, or developer relations team"
    rows.append({"Priority":"1 - send first" if early else "2 - send later","Company":c,"Website":site,"Email":"","FirstName":"" if who=="Founder" else who.split()[0],"Contact":"Founder / CEO" if who=="Founder" else f"{who} (CEO); better: partnerships or DevRel email","Where to find email":where,"Subject":f"{c} x Cohort Zero: AI hackathons with 1,000+ builders in Pakistan","Body":body,"Status":""})
with open('../cohort-zero-sponsor-emails-mailmerge.csv','w',newline='',encoding='utf-8') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0].keys()));w.writeheader();w.writerows(rows)
print(len(rows))
