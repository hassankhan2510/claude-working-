import whisper,torch,sys
from whisper.tokenizer import get_tokenizer
m=whisper.load_model('large-v3');m.eval()
tok=get_tokenizer(m.is_multilingual,num_languages=m.num_languages,language='en',task='transcribe')
a=whisper.load_audio('audio/c0029.wav')
def score(seg,cands,lang):
    t=get_tokenizer(m.is_multilingual,num_languages=m.num_languages,language=lang,task='transcribe')
    au=whisper.pad_or_trim(a[int(seg[0]*16000):int(seg[1]*16000)])
    mel=whisper.log_mel_spectrogram(au,n_mels=m.dims.n_mels).unsqueeze(0)
    with torch.no_grad():
        enc=m.encoder(mel)
        for c in cands:
            ids=list(t.sot_sequence_including_notimestamps)+t.encode(' '+c)
            x=torch.tensor([ids]);lo=m.decoder(x,enc)
            lp=torch.log_softmax(lo[0,:-1],-1);tg=x[0,1:]
            n=len(t.sot_sequence_including_notimestamps)-1
            s=lp[torch.arange(len(tg)),tg][n:].sum().item()
            print(f'  {s:8.2f}  {c}')
print('seg A');score((0,5.5),['What you will get is AI credits, production tools and courses.','What you will get is AI credits, production tools and course.','What you will get is AI credits, production tools and compute.','What you will get is AI credits, production tools and cause.','What you will get is AI credits, production tools and calls.','What you will get is AI credits, production tools and cohorts.','What you will get is AI credits, production tools and cloud.'],'en')
print('seg B');score((5.8,8.4),['Research ke liye full support.','Results ke liye full support.','Resources ke liye full support.','Researchers ke liye full support.','Projects ke liye full support.'],'en')
