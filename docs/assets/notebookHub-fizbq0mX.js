import{w as e}from"./academy-academic-CrEM6GIt.js";import{d as t,u as n}from"./academy-library-Dd6PyNpX.js";var r=e(`book-open-check`,[[`path`,{d:`M12 21V7`,key:`gj6g52`}],[`path`,{d:`m16 12 2 2 4-4`,key:`mdajum`}],[`path`,{d:`M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3`,key:`8arnkb`}]]),i=e(`brain-circuit`,[[`path`,{d:`M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z`,key:`l5xja`}],[`path`,{d:`M9 13a4.5 4.5 0 0 0 3-4`,key:`10igwf`}],[`path`,{d:`M6.003 5.125A3 3 0 0 0 6.401 6.5`,key:`105sqy`}],[`path`,{d:`M3.477 10.896a4 4 0 0 1 .585-.396`,key:`ql3yin`}],[`path`,{d:`M6 18a4 4 0 0 1-1.967-.516`,key:`2e4loj`}],[`path`,{d:`M12 13h4`,key:`1ku699`}],[`path`,{d:`M12 18h6a2 2 0 0 1 2 2v1`,key:`105ag5`}],[`path`,{d:`M12 8h8`,key:`1lhi5i`}],[`path`,{d:`M16 8V5a2 2 0 0 1 2-2`,key:`u6izg6`}],[`circle`,{cx:`16`,cy:`13`,r:`.5`,key:`ry7gng`}],[`circle`,{cx:`18`,cy:`3`,r:`.5`,key:`1aiba7`}],[`circle`,{cx:`20`,cy:`21`,r:`.5`,key:`yhc1fs`}],[`circle`,{cx:`20`,cy:`8`,r:`.5`,key:`1e43v0`}]]),a=e(`lock-keyhole`,[[`circle`,{cx:`12`,cy:`16`,r:`1`,key:`1au0dj`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`,key:`6s8ecr`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`,key:`1pqi11`}]]),o={ar:[`أجب بلغة السؤال، مباشرة وبوضوح، وبالاعتماد على الملاحظات التعليمية المرفقة فقط.`,`هذه ملاحظات تعليمية من INSCO وليست نص كود أو إجراء مشروع معتمداً. لا تستنتج منها حدود قبول حالية أو أرقام بنود أو متطلبات إلزامية غير مذكورة.`,`إذا سأل المستخدم عن قبول/رفض أو قيمة كودية أو إصدار نافذ، اطلب الكود والإصدار والإجراء الحاكم أو تحقّق من مصدر رسمي قبل الجزم. لا تختلق مصادر أو روابط أو أرقاماً.`,`ميّز بين المبدأ التعليمي والقرار الهندسي للموقع، ولا تعرض التفكير الداخلي الخاص. استخدم إجابة موجزة منظمة.`].join(`
`),en:[`Answer in the language of the question, directly and clearly, using only the supplied educational notes.`,`These are INSCO study notes, not an approved code text or project procedure. Do not infer current acceptance limits, clause numbers, or mandatory requirements that are not explicitly supplied.`,`For accept/reject decisions, code values, or effective editions, ask for the governing code, edition, and procedure or verify an official source before asserting. Never invent sources, URLs, or numbers.`,`Separate educational principles from site engineering decisions, do not expose private reasoning, and keep the answer concise and structured.`].join(`
`)},s=(e,t)=>({title:e.title[t],summary:e.summary[t],principle:e.sections[0]?.body[t]??``,practice:e.sections[1]?.body[t]??``,limitations:e.sections[2]?.body[t]??``,question:e.question[t],options:e.options.map(e=>e[t]),answer:e.answer,explanation:e.explanation[t],example:e.example[t]});function c(e){let t=new Map(n.map(e=>[e.id,e]));return e.map(e=>{let n=t.get(e);if(!n)throw Error(`Unknown academy source "${e}" in AI training lesson.`);return`${n.publisher}: ${n.title} (${e})`}).join(`; `)}var l=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function u(e,t){return e>>>t|e<<32-t}function d(e){let t=new TextEncoder().encode(e),n=Math.floor(t.length*8/4294967296),r=t.length*8>>>0,i=Math.ceil((t.length+9)/64)*64,a=new Uint8Array(i);a.set(t),a[t.length]=128;let o=new DataView(a.buffer);o.setUint32(i-8,n,!1),o.setUint32(i-4,r,!1);let s=1779033703,c=3144134277,d=1013904242,f=2773480762,p=1359893119,m=2600822924,h=528734635,g=1541459225,_=new Uint32Array(64);for(let e=0;e<i;e+=64){for(let t=0;t<16;t++)_[t]=o.getUint32(e+t*4,!1);for(let e=16;e<64;e++){let t=u(_[e-15],7)^u(_[e-15],18)^_[e-15]>>>3,n=u(_[e-2],17)^u(_[e-2],19)^_[e-2]>>>10;_[e]=_[e-16]+t+_[e-7]+n>>>0}let t=s,n=c,r=d,i=f,a=p,v=m,y=h,b=g;for(let e=0;e<64;e++){let o=u(a,6)^u(a,11)^u(a,25),s=a&v^~a&y,c=b+o+s+l[e]+_[e]>>>0,d=(u(t,2)^u(t,13)^u(t,22))+(t&n^t&r^n&r)>>>0;b=y,y=v,v=a,a=i+c>>>0,i=r,r=n,n=t,t=c+d>>>0}s=s+t>>>0,c=c+n>>>0,d=d+r>>>0,f=f+i>>>0,p=p+a>>>0,m=m+v>>>0,h=h+y>>>0,g=g+b>>>0}return s>>>0}function f(e){return d(e)%5}function p(e,t,n,r,i,a){let l=[`INSCO lesson: ${s(e,t).title} [${e.id}]`,`Study-note source metadata: ${c(e.sources)}`,r].join(`
`),u=`${t===`ar`?`ملاحظات مرجعية تعليمية:`:`Educational reference notes:`}\n${l}\n\n${i}`;return{lessonId:e.id,language:t,task:n,sources:[...e.sources],example:{systemInstruction:{role:`system`,parts:[{text:o[t]}]},contents:[{role:`user`,parts:[{text:u}]},{role:`model`,parts:[{text:a}]}]}}}function m(e,t){let n=s(e,t),r=t===`ar`,i=n.options[n.answer];if(!i||!n.explanation||!n.principle||!n.practice||!n.limitations)return[];let a=(e,t)=>`${e}: ${t}`;return[p(e,t,`quiz`,[a(r?`الملخص`:`Summary`,n.summary),a(r?`المبدأ`:`Principle`,n.principle),a(r?`التطبيق`:`Application`,n.practice),a(r?`القيود`:`Limitations`,n.limitations),a(r?`مثال`:`Example`,n.example),a(r?`سؤال`:`Question`,n.question),a(r?`الاختيارات`:`Options`,n.options.map((e,t)=>`${t+1}. ${e}`).join(` | `))].join(`\\n`),r?`أجب عن سؤال التحقق، واختر إجابة واحدة ثم فسّرها بجملة. السؤال: ${n.question}`:`Answer the knowledge check with one choice and a brief explanation. Question: ${n.question}`,r?`الإجابة: ${i}.\\nالتفسير: ${n.explanation}`:`Answer: ${i}.\\nExplanation: ${n.explanation}`),p(e,t,`principle`,[a(r?`الملخص`:`Summary`,n.summary),a(r?`التطبيق`:`Application`,n.practice),a(r?`القيود`:`Limitations`,n.limitations)].join(`\\n`),r?`اشرح المبدأ الأساسي في درس «${n.title}» باختصار.`:`Briefly explain the core principle in the lesson “${n.title}”.`,n.principle),p(e,t,`application`,[a(r?`الملخص`:`Summary`,n.summary),a(r?`المبدأ`:`Principle`,n.principle),a(r?`القيود`:`Limitations`,n.limitations)].join(`\\n`),r?`ما خطوات التطبيق العملي التعليمية في درس «${n.title}»؟`:`What educational application steps does the lesson “${n.title}” describe?`,n.practice),p(e,t,`limitations`,[a(r?`الملخص`:`Summary`,n.summary),a(r?`المبدأ`:`Principle`,n.principle),a(r?`التطبيق`:`Application`,n.practice)].join(`\\n`),r?`ما أهم القيود أو الأخطاء الشائعة المذكورة في درس «${n.title}»؟`:`What key limitations or common mistakes does the lesson “${n.title}” identify?`,n.limitations)]}function h(){let e=[],r=[],i=[];for(let a of t){if(!a.sources.length||a.sources.some(e=>!n.some(t=>t.id===e)))throw Error(`Lesson "${a.id}" has missing or unknown source metadata.`);let t=[`ar`,`en`].flatMap(e=>m(a,e));t.length===8?(f(a.id)===0?r:e).push(...t):i.push(a.id)}if(e.length<100||r.length<16)throw Error(`Insufficient authored lesson data: ${e.length} train / ${r.length} validation examples.`);return{train:e,validation:r,skipped:i}}function g(e){return e.map(({example:e,lessonId:t,language:n,task:r})=>{let[i,a]=e.contents;return JSON.stringify({lesson_id:t,language:n,task:r,messages:[{role:`system`,content:e.systemInstruction.parts.map(e=>e.text).join(`
`)},{role:`user`,content:i.parts.map(e=>e.text).join(`
`)},{role:`assistant`,content:a.parts.map(e=>e.text).join(`
`)}]})}).join(`
`)+`
`}var _=`insco-kaggle-benchmark/1`,v=`insco-kaggle-sft/1`,y=`Qwen/Qwen2.5-1.5B-Instruct`,b={min:1,max:60},x={train:`insco_train.jsonl`,validation:`insco_validation.jsonl`,datasetMeta:`dataset-metadata.json`,training:`insco_train_lora.ipynb`,evaluation:`insco_benchmark.ipynb`,readme:`README.md`};function S(e,t){return`${JSON.stringify({title:`INSCO Academy SFT (private)`,id:`insco/insco-academy-sft-private`,licenses:[{name:`other`}],description:`Bilingual authored INSCO Academy study notes exported as supervised fine-tuning chat examples. Not an engineering code, procedure or acceptance-limit authority. Review every example before use.`,resources:[{path:x.train,description:"chat `messages` training split (lesson-level split)"},{path:x.validation,description:`held-out validation split — never train on this file`}],keywords:[`ndt`,`academy`,`sft`,`bilingual`,`insco`],notes:{lessons:t,format:v,generatedAt:e}},null,2)}\n`}var C=`# INSCO Academy — supervised fine-tuning export

These files are generated from **authored, bilingual INSCO Academy study notes**
(\`src/data/academyKnowledge.ts\`) and nothing else. No customer data, no private
Drive material and no conversation logs are included.

| File | Split | Use |
| --- | --- | --- |
| \`${x.train}\` | train | fine-tuning only |
| \`${x.validation}\` | held out | evaluation only — never train on it |

Each line is \`{"lesson_id","language","task","messages":[system,user,assistant]}\`
with a chat-format \`messages\` list, ready for Hugging Face \`datasets\`, TRL or
Unsloth.

## Before you upload anything

* The split is by **whole lesson**, so a lesson's translation can never leak from
  train into validation. Do not re-split by line.
* A qualified INSCO reviewer must check every example, its source rights and its
  technical wording first.
* This is study material. It must not be used to teach code acceptance limits,
  qualification decisions or site procedures.
* Upload it as a **private** Kaggle Dataset.

Generated by the INSCO site (Notebooks lab). No cloud job was started by the export.
`;function w(e=new Date().toISOString()){let{train:n,validation:r,skipped:i}=h();if(i.length)throw Error(`Refusing to export: ${i.length} lesson(s) missing required fields.`);let a=new Set([...n,...r].map(e=>e.lessonId)),o=t.length;if(a.size!==o)throw Error(`Split covers ${a.size} of ${o} lessons; refusing a partial export.`);return{files:[{kind:`train`,name:x.train,text:g(n),mime:`application/x-ndjson`},{kind:`validation`,name:x.validation,text:g(r),mime:`application/x-ndjson`},{kind:`datasetMeta`,name:x.datasetMeta,text:S(e,o),mime:`application/json`},{kind:`readme`,name:x.readme,text:C,mime:`text/markdown`}],trainExamples:n.length,validationExamples:r.length,lessons:o,generatedAt:e}}function T(e){let t=e.split(`
`);return t.map((e,n)=>n===t.length-1?e:`${e}\n`).filter(e=>e.length>0)}function E(e){return{cell_type:`markdown`,metadata:{},source:T(e.trim()+`
`)}}function D(e){return{cell_type:`code`,metadata:{},execution_count:null,outputs:[],source:T(e.trim()+`
`)}}function O(e,t){return`${JSON.stringify({cells:e,metadata:{kernelspec:{display_name:`Python 3`,language:`python`,name:`python3`},language_info:{name:`python`,version:`3.11`,mimetype:`text/x-python`,codemirror_mode:{name:`ipython`,version:3},pygments_lexer:`ipython3`,nbconvert_exporter:`python`,file_extension:`.py`},kaggle:{accelerator:`gpu`,dataSources:[],isInternetEnabled:!0},insco:{title:t,format:v}},nbformat:4,nbformat_minor:5},null,2)}\n`}var k=`## What this notebook is not

* It does **not** turn study notes into an engineering authority. Acceptance
  limits, code clauses and qualification decisions need the governing code, its
  edition and a qualified reviewer.
* It does **not** upload anything on its own. Every write goes to
  \`/kaggle/working\`, which you can download or attach to a private notebook.
* It does **not** call a paid service. Kaggle's free GPU quota applies and may be
  queued or exhausted.`;function A(e=y){return O([E(`# INSCO — LoRA tuning on a free Kaggle GPU

Fine-tunes a small \`LoRA\` **adapter** on top of \`${e}\` using the INSCO
Academy chat export. Data is read from a **private** Kaggle Dataset you attach to
this notebook; nothing is uploaded by this file.

Run order: Dataset attached → GPU selected → *Run all*.

The only artifact produced is \`insco-lora-<timestamp>/\` in \`/kaggle/working\`.
${k}`),E(`## 1 · Runtime checks

Fail early with a clear message instead of an OOM ten minutes in.`),D(`import json, os, sys, glob, time, random
from pathlib import Path

import torch

WORK = Path('/kaggle/working')
INPUT = Path('/kaggle/input')

assert torch.cuda.is_available(), (
    'No GPU. Open Settings > Accelerator > GPU (T4 x2 is free), then re-run this cell.'
)
print('torch', torch.__version__, '| cuda', torch.version.cuda)
print(torch.cuda.get_device_name(0))

# Find the two JSONL files anywhere under /kaggle/input so the notebook does not
# depend on the dataset slug you happened to choose.
train_files = sorted(glob.glob('/kaggle/input/**/insco_train.jsonl', recursive=True))
valid_files = sorted(glob.glob('/kaggle/input/**/insco_validation.jsonl', recursive=True))
assert train_files, 'insco_train.jsonl not found. Attach the private dataset from the INSCO site.'
assert valid_files, 'insco_validation.jsonl not found. Attach the private dataset from the INSCO site.'
TRAIN_FILE, VALID_FILE = Path(train_files[0]), Path(valid_files[0])
print('train:', TRAIN_FILE)
print('validation:', VALID_FILE, '— held out, evaluated only, never trained on')`),E(`## 2 · Pinned libraries

Versions are pinned so a run in six months reproduces this one.`),D(`%pip -q install "transformers==4.49.0" "datasets==3.3.2" "peft==0.14.0" "trl==0.15.2" "accelerate==1.3.0"`),E(`## 3 · Load and audit the data

The audit is part of the notebook on purpose: you should see the lesson count,
both languages and both splits before a single gradient is computed.`),D(`from datasets import load_dataset

raw = load_dataset('json', data_files={'train': str(TRAIN_FILE), 'validation': str(VALID_FILE)})
print(raw)

train_lessons = {json.loads(l)['lesson_id'] for l in TRAIN_FILE.read_text(encoding='utf-8').splitlines() if l.strip()}
valid_lessons = {json.loads(l)['lesson_id'] for l in VALID_FILE.read_text(encoding='utf-8').splitlines() if l.strip()}
leak = train_lessons & valid_lessons
assert not leak, f'Lesson-level split is broken; these lessons are in both files: {sorted(leak)[:5]}'

langs = sorted({r['language'] for r in raw['train']})
assert langs == ['ar', 'en'], f'expected bilingual data, found {langs}'
print(f'{len(train_lessons)} training lessons / {len(valid_lessons)} held-out lessons')
print('no lesson appears in both splits ✓')`),E(`## 4 · Chat template and loss masking

Only the **assistant** tokens contribute to the loss. Training on the user turn or
on the system instruction teaches the model to imitate the prompt.`),D(`from transformers import AutoTokenizer

BASE_MODEL = '${e}'
MAX_LEN = 1024
tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL)
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

def render(messages):
    prompt = tokenizer.apply_chat_template(messages[:-1], tokenize=False, add_generation_prompt=True)
    full = tokenizer.apply_chat_template(messages, tokenize=False)
    prompt_ids = tokenizer(prompt, add_special_tokens=False)['input_ids']
    full_ids = tokenizer(full, add_special_tokens=False)['input_ids'][:MAX_LEN]
    labels = list(full_ids)
    for i in range(min(len(prompt_ids), len(labels))):
        labels[i] = -100
    if all(l == -100 for l in labels):
        return None  # the answer was truncated away; drop the example
    return {'input_ids': full_ids, 'labels': labels}

def to_features(row):
    out = render(row['messages'])
    return out if out else {'input_ids': [], 'labels': []}

train_ds = raw['train'].map(to_features, remove_columns=raw['train'].column_names).filter(lambda r: len(r['input_ids']) > 8)
valid_ds = raw['validation'].map(to_features, remove_columns=raw['validation'].column_names).filter(lambda r: len(r['input_ids']) > 8)
print(train_ds, valid_ds)`),E(`## 5 · Train the adapter

One epoch on a few hundred examples is enough to show whether the format is learned;
it is not enough to claim quality. Raise the epoch count only after a reviewer has
checked the data.`),D(`from transformers import AutoModelForCausalLM
from peft import LoraConfig
from trl import SFTTrainer, SFTConfig

model = AutoModelForCausalLM.from_pretrained(BASE_MODEL, torch_dtype=torch.bfloat16, device_map='auto')

lora = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05, bias='none', task_type='CAUSAL_LM',
    target_modules=['q_proj', 'k_proj', 'v_proj', 'o_proj'],
)

args = SFTConfig(
    output_dir=str(WORK / 'checkpoints'),
    num_train_epochs=1,
    per_device_train_batch_size=2,
    gradient_accumulation_steps=8,
    learning_rate=2e-4,
    lr_scheduler_type='cosine',
    warmup_ratio=0.03,
    logging_steps=10,
    save_strategy='epoch',
    bf16=True,
    max_length=MAX_LEN,
    packing=False,
    report_to='none',
    seed=42,
)

trainer = SFTTrainer(model=model, args=args, train_dataset=train_ds, eval_dataset=valid_ds, peft_config=lora)
trainer.train()`),E(`## 6 · Evaluate on the held-out lessons

Loss on lessons the adapter never saw. Compare it with the base model before you
claim improvement — a lower loss is a signal, not a proof.`),D(`import math
metrics = trainer.evaluate()
print(json.dumps(metrics, indent=2, default=float))
print('perplexity:', math.exp(metrics['eval_loss']))`),E(`## 7 · Save the adapter (and where it is allowed to live)

A timestamped folder in \`/kaggle/working\`. Do not publish it publicly; it is
trained on the same private notes.`),D(`stamp = time.strftime('%Y%m%d-%H%M%S')
out_dir = WORK / f'insco-lora-{stamp}'
trainer.save_model(str(out_dir))
tokenizer.save_pretrained(str(out_dir))
(WORK / 'insco-lora-latest.txt').write_text(str(out_dir), encoding='utf-8')

meta = {
    'base_model': BASE_MODEL,
    'adapter_dir': str(out_dir),
    'train_examples': len(train_ds),
    'validation_examples': len(valid_ds),
    'eval_loss': float(metrics['eval_loss']),
    'created_at': stamp,
    'data': 'authored INSCO Academy study notes only',
    'note': 'Educational adapter. Not an engineering authority.',
}
(out_dir / 'insco-adapter.json').write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding='utf-8')
print('adapter written to', out_dir)
print('download it from the notebook Output tab')`),E(`## 8 · Quick sanity prompt

A format check, not a quality check: the adapter should answer in the same style
as the notes.${k}`),D(`from peft import PeftModel
from transformers import pipeline

peft_model = PeftModel.from_pretrained(model, str(out_dir))
merged = peft_model.merge_and_unload()
gen = pipeline('text-generation', model=merged, tokenizer=tokenizer, max_new_tokens=200, do_sample=False, device_map='auto')

messages = [
    {'role': 'system', 'content': 'Answer in the language of the question using the supplied educational notes only. Never invent sources.'},
    {'role': 'user', 'content': 'اشرح المبدأ الأساسي في اختبار الجسيمات المغناطيسية باختصار.'},
]
prompt = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
print(gen(prompt)[0]['generated_text'][len(prompt):])`)],`INSCO LoRA training`)}function j(e,t,n){let r=e.title[t],i=t===`ar`?[`اشرح المبدأ الأساسي في درس «${r}».`,`ما خطوات التطبيق العملي في درس «${r}»؟`,`ما أهم قيود وأخطاء درس «${r}»؟`]:[`Briefly explain the core principle of the lesson "${r}".`,`What are the practical application steps in the lesson "${r}"?`,`What are the key limitations of the lesson "${r}"?`];return{id:`${e.id}:${t}:${n%i.length}`,lessonId:e.id,language:t,question:i[n%i.length],sources:[...e.sources]}}function M(e=12){let n=Math.max(b.min,Math.min(b.max,Math.floor(e))),r=[];for(let e of t)for(let t of[`ar`,`en`])if(r.push(j(e,t,r.length)),r.length>=n)return r;return r}function N(e,t,n){return`import json, time, urllib.request, urllib.error
from pathlib import Path

GATEWAY = '${e}'.rstrip('/')
ENDPOINT = '${n}'
CASES = json.loads(r"""${JSON.stringify(t.map(e=>({id:e.id,question:e.question,language:e.language})),null,1)}""")
TIMEOUT_S = 60

def post(case):
    body = json.dumps({'messages': [{'role': 'user', 'content': case['question']}], 'language': case['language']}).encode('utf-8')
    request = urllib.request.Request(
        GATEWAY + ENDPOINT, data=body, method='POST',
        headers={'Content-Type': 'application/json', 'Accept': 'text/event-stream'},
    )
    started = time.time()
    with urllib.request.urlopen(request, timeout=TIMEOUT_S) as response:
        raw = response.read().decode('utf-8', 'replace')
    elapsed = int((time.time() - started) * 1000)
    text, meta = '', None
    for frame in raw.split('\\n\\n'):
        for line in frame.splitlines():
            if not line.startswith('data: '):
                continue
            try:
                event = json.loads(line[6:])
            except json.JSONDecodeError:
                continue
            if event.get('type') == 'meta':
                meta = event.get('meta') or {}
            elif event.get('type') == 'delta':
                text += event.get('text') or ''
            elif event.get('type') == 'error':
                return {'ok': False, 'error': (event.get('error') or {}).get('code', 'error'), 'elapsedMs': elapsed, 'text': ''}
    return {'ok': True, 'text': text, 'meta': meta or {}, 'elapsedMs': elapsed}

results = []
for index, case in enumerate(CASES):
    if index:
        # The free gateway allows 10 requests/minute per IP; 6.5 s keeps us under it
        # without the report filling up with 429s.
        time.sleep(6.5)
    try:
        out = post(case)
    except urllib.error.HTTPError as error:
        out = {'ok': False, 'error': f'http_{error.code}', 'elapsedMs': 0, 'text': ''}
    except Exception as error:  # noqa: BLE001 — the report records the failure instead of hiding it
        out = {'ok': False, 'error': type(error).__name__, 'elapsedMs': 0, 'text': ''}
    text = out.get('text', '')
    meta = out.get('meta') or {}
    results.append({
        'id': case['id'],
        'language': case['language'],
        'ok': bool(out['ok']),
        'error': out.get('error'),
        'latencyMs': int(out.get('elapsedMs') or 0),
        'chars': len(text),
        'retrieved': int(meta.get('retrieved') or 0),
        'confident': bool(meta.get('confident')),
        'citations': len(meta.get('citations') or []),
        'model': meta.get('model'),
        'provider': meta.get('provider'),
    })
    print(f"{case['id']:<40} ok={results[-1]['ok']} retrieved={results[-1]['retrieved']} {results[-1]['latencyMs']}ms")

ok = [r for r in results if r['ok']]
report = {
    'format': '${_}',
    'generatedAt': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
    'gateway': GATEWAY,
    'endpoint': ENDPOINT,
    'totals': {
        'cases': len(results),
        'answered': len(ok),
        'confident': sum(1 for r in ok if r['confident']),
        'withCitations': sum(1 for r in ok if r['citations'] > 0),
        'avgLatencyMs': int(sum(r['latencyMs'] for r in ok) / len(ok)) if ok else 0,
        'avgChars': int(sum(r['chars'] for r in ok) / len(ok)) if ok else 0,
    },
    'results': results,
    'note': 'Measures the live INSCO tutor endpoint. Retrieval and confidence come from the gateway meta event; no model here is asked to judge its own answer.',
}

out_path = Path('/kaggle/working/insco-benchmark.json')
out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
print('\\n', json.dumps(report['totals'], indent=2))
print('report written to', out_path, '— download it and open it on the Notebooks lab page')`}function P(e,t=`/api/ai/tutor`,n=12){let r=M(n);return O([E(`# INSCO — answer-quality benchmark

Asks the **live** INSCO tutor \`${t}\` a fixed set of ${r.length} questions
(drawn from authored Academy lessons, both languages) and writes one report:
\`/kaggle/working/insco-benchmark.json\`.

Download that file and open it on the site's *Notebooks lab* page — it is validated
before anything is displayed.

Two honest limits:

* **No answer scoring here.** The gateway reports retrieval count, citation count,
  confidence and latency; those are measured, not judged. Scoring wording quality
  needs a human reviewer or a second model, and neither is pretended to exist.
* The free gateway is rate-limited (\`10/min\`, \`200/day\`). Keep the case count small;
  a \`429\` is recorded as a failure in the report rather than retried in a loop.

${k}`),E(`## 1 · Environment`),D(`import sys
assert sys.version_info >= (3, 9), sys.version
print('python', sys.version.split()[0])`),E(`## 2 · Stay inside the published rate limit

The gateway allows **10 requests/minute per IP**. The cell below sleeps 6.5 s
between cases, so the run is slow on purpose: a set of \${cases.length} questions
takes about \${Math.ceil(cases.length * 6.5 / 60)} minutes. A \`429\` is recorded as a
failure in the report rather than retried in a loop.`),E(`## 3 · Ask the live site`),D(N(e,r,t)),E("## 4 · What the numbers mean\n\n| Field | Where it comes from |\n| --- | --- |\n| `retrieved` / `citations` | the gateway's `meta` event — real library hits |\n| `confident` | the gateway's own threshold; `false` means it refused to answer |\n| `latencyMs` | measured here, wall clock, including network |\n| `chars` | answer length; a long answer is not a better one |\n\nA run where most cases are `confident: false` is a **finding about the library**, not\na failure of the notebook.")],`INSCO answer benchmark`)}var F=524288;function I(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function L(e,t=0){return typeof e==`number`&&Number.isFinite(e)?Math.max(0,Math.round(e)):t}function R(e){let t=[];if(e.length>F)return{ok:!1,errors:[`report is larger than 512 KB`]};let n;try{n=JSON.parse(e)}catch{return{ok:!1,errors:[`not valid JSON`]}}if(!I(n))return{ok:!1,errors:[`report must be a JSON object`]};n.format!==`insco-kaggle-benchmark/1`&&t.push(`unsupported format (expected ${_})`),(typeof n.generatedAt!=`string`||Number.isNaN(Date.parse(n.generatedAt)))&&t.push(`generatedAt is not an ISO timestamp`),(typeof n.gateway!=`string`||!/^https?:\/\//.test(n.gateway))&&t.push(`gateway is not an http(s) URL`);let r=[];if(!Array.isArray(n.results))t.push(`results is not an array`);else if(n.results.length>500)t.push(`results has more than 500 rows`);else for(let e of n.results){if(!I(e)){t.push(`a result row is not an object`);continue}let n={id:typeof e.id==`string`?e.id.slice(0,120):``,language:e.language===`en`?`en`:`ar`,ok:e.ok===!0,error:typeof e.error==`string`?e.error.slice(0,60):null,latencyMs:L(e.latencyMs),chars:L(e.chars),retrieved:L(e.retrieved),confident:e.confident===!0,citations:L(e.citations),model:typeof e.model==`string`?e.model.slice(0,60):null,provider:typeof e.provider==`string`?e.provider.slice(0,40):null};n.id||t.push(`a result row has no id`),r.push(n)}if(t.length)return{ok:!1,errors:[...new Set(t)]};let i=r.filter(e=>e.ok),a={cases:r.length,answered:i.length,confident:i.filter(e=>e.confident).length,withCitations:i.filter(e=>e.citations>0).length,avgLatencyMs:i.length?Math.round(i.reduce((e,t)=>e+t.latencyMs,0)/i.length):0,avgChars:i.length?Math.round(i.reduce((e,t)=>e+t.chars,0)/i.length):0};return{ok:!0,errors:[],report:{format:_,generatedAt:n.generatedAt,gateway:n.gateway,endpoint:typeof n.endpoint==`string`?n.endpoint.slice(0,120):``,totals:a,results:r,note:typeof n.note==`string`?n.note.slice(0,500):void 0,placeholder:n.placeholder===!0||void 0}}}var z=null;function B(e){if(!z){z=new Uint32Array(256);for(let e=0;e<256;e+=1){let t=e;for(let e=0;e<8;e+=1)t=t&1?3988292384^t>>>1:t>>>1;z[e]=t>>>0}}let t=4294967295;for(let n of e)t=z[(t^n)&255]^t>>>8;return(t^4294967295)>>>0}var V=e=>new TextEncoder().encode(e);function H(e){let t=[],n=[],r=0;for(let i of e){let e=V(i.name),a=V(i.text),o=i.date??new Date,s=(o.getHours()<<11|o.getMinutes()<<5|Math.floor(o.getSeconds()/2))&65535,c=(Math.max(1980,o.getFullYear())-1980<<9|o.getMonth()+1<<5|o.getDate())&65535,l=B(a),u=new Uint8Array(30+e.length),d=new DataView(u.buffer);d.setUint32(0,67324752,!0),d.setUint16(4,20,!0),d.setUint16(6,0,!0),d.setUint16(8,0,!0),d.setUint16(10,s,!0),d.setUint16(12,c,!0),d.setUint32(14,l,!0),d.setUint32(18,a.length,!0),d.setUint32(22,a.length,!0),d.setUint16(26,e.length,!0),d.setUint16(28,0,!0),u.set(e,30);let f=new Uint8Array(46+e.length),p=new DataView(f.buffer);p.setUint32(0,33639248,!0),p.setUint16(4,20,!0),p.setUint16(6,20,!0),p.setUint16(8,0,!0),p.setUint16(10,0,!0),p.setUint16(12,s,!0),p.setUint16(14,c,!0),p.setUint32(16,l,!0),p.setUint32(20,a.length,!0),p.setUint32(24,a.length,!0),p.setUint16(28,e.length,!0),p.setUint16(30,0,!0),p.setUint16(32,0,!0),p.setUint16(34,0,!0),p.setUint16(36,0,!0),p.setUint32(38,0,!0),p.setUint32(42,r,!0),f.set(e,46),t.push(u,a),n.push(f),r+=u.length+a.length}let i=n.reduce((e,t)=>e+t.length,0),a=new Uint8Array(22),o=new DataView(a.buffer);o.setUint32(0,101010256,!0),o.setUint16(8,e.length,!0),o.setUint16(10,e.length,!0),o.setUint32(12,i,!0),o.setUint32(16,r,!0);let s=[...t,...n,a],c=s.reduce((e,t)=>e+t.length,0),l=new Uint8Array(c),u=0;for(let e of s)l.set(e,u),u+=e.length;return l}function U(e){let t=e.generatedAt??new Date().toISOString(),n=w(t),r=M(e.cases??12).length,i=new Date(t);return{zip:H([...n.files.map(e=>({name:e.name,text:e.text,date:i})),{name:x.training,text:A(e.baseModel),date:i},{name:x.evaluation,text:P(e.gatewayBase,e.endpoint,e.cases??12),date:i},{name:`START-HERE.md`,date:i,text:`# INSCO → Kaggle, in four steps

1. \`${x.datasetMeta}\` + the two JSONL files → a **private** Kaggle Dataset
   (Datasets → New Dataset → upload all three files).
2. The dataset → **New Notebook** → Settings → Accelerator → **GPU (T4)**.
3. Upload \`${x.training}\` (File → Import notebook) and *Run all* —
   this is the training path. It writes \`insco-lora-<timestamp>/\` to the output.
4. Upload \`${x.evaluation}\` and *Run all* — this is the benchmark
   path. It writes \`insco-benchmark.json\`; download it and open it on the site's
   Notebooks lab page.

Free tier only. Nothing in this bundle uploads your data by itself, and nothing
here is engineering approval — review the notes before training on them.
`}]),fileName:`insco-kaggle-${t.slice(0,10)}.zip`,dataset:n,cases:r}}var W={hosted:`https://inscondteg.vercel.app`,tutor:`/api/ai/tutor`};export{w as a,R as c,r as d,M as i,a as l,b as n,U as o,W as r,H as s,y as t,i as u};