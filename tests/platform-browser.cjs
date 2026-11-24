/* Shared browser journeys for source and the self-contained build. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const platforms=require('../platform-learning.js');

async function checkPlatformTraining(browser,target,output) {
  const base=target.split('#')[0].split('?')[0],results=[],label=target.includes('/dist/')?'built':'source';
  async function readableText(page) {
    const minimum=await page.evaluate(()=>{
      const rgb=value=>(value.match(/[\d.]+/g)||[]).map(Number);
      const luminance=color=>color.slice(0,3).map(value=>{value/=255;return value<=.04045?value/12.92:((value+.055)/1.055)**2.4;}).reduce((sum,value,index)=>sum+value*[.2126,.7152,.0722][index],0);
      function background(element) {
        const parents=[];for(let current=element;current;current=current.parentElement)parents.push(current);
        let result=[255,255,255];for(const current of parents.reverse()){const value=rgb(getComputedStyle(current).backgroundColor),alpha=value[3]??1;result=result.map((v,index)=>value[index]*alpha+v*(1-alpha));}return result;
      }
      return Math.min(...[...document.querySelectorAll('.platform-page :is(h3,h4,h5,p,summary,a,button,dt,dd,li)')].filter(element=>element.checkVisibility()&&element.textContent.trim()).map(element=>{const foreground=luminance(rgb(getComputedStyle(element).color)),back=luminance(background(element));return (Math.max(foreground,back)+.05)/(Math.min(foreground,back)+.05);}));
    });
    assert.ok(minimum>=4.5,'Platform text contrast: '+minimum);
  }
  for(const width of [390,1440]) {
    const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'});
    const page=await context.newPage(),errors=[],requests=[];
    await page.addInitScript(()=>{
      Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.sharedSearchLink=text;}}});
    });
    page.on('pageerror',error=>errors.push(error.message));
    page.on('request',request=>requests.push(request.url()));
    await page.goto(base+'#learn');
    await page.waitForFunction(()=>document.activeElement.id==='learnTitle');
    assert.equal(await page.locator('.fundamentals-tree').count(),0);
    assert.equal(await page.getByRole('link',{name:'Start Git fundamentals'}).getAttribute('href'),'#learn/inspect/initial');
    await page.getByRole('link',{name:'Explore platform training'}).focus();await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.activeElement.id==='platformTitle');
    assert.equal(new URL(page.url()).hash,'#learn/platforms');
    assert.equal(await page.locator('.platform-page ol.course-list > li').count(),7);
    for(const lesson of platforms.lessons) {
      await page.goto(base+platforms.extraUrl('github',lesson.id));
      await page.waitForFunction(()=>document.activeElement.id==='platformCheckpointTitle');
      await page.locator('.lesson-movement a').click();
      await page.locator('.platform-switch a').last().click();
      assert.equal(new URL(page.url()).hash,platforms.extraUrl('gitlab',lesson.id,2));
      assert.equal(await page.getByText('Worked answer',{exact:true}).isVisible(),true);
      await page.getByText('Show a hint',{exact:true}).click();
      assert.equal(await page.locator('.practice-hint').evaluate(element=>element.open),true);
      assert.equal(await page.locator('.practice-answer').evaluate(element=>element.open),false,'A hint does not reveal the worked answer');
      assert.match(await page.locator('.learning-transfer').innerText(),/Check your work/);
      assert.equal(await page.locator('.lesson-outline [aria-current="step"]').count(),1);
      assert.equal(await page.getByRole('heading',{name:'Browser example',exact:true}).isVisible(),true);
      assert.equal(await page.getByText('Optional practice on your account',{exact:true}).evaluate(summary=>summary.parentElement.open),false);
    }
    await page.goto(base+platforms.extraUrl('gitlab','review',2));
    await page.getByRole('link',{name:'Follow the Git conflict resolution exercise'}).click();
    await page.reload();
    await page.locator('#learningCourse [data-platform-return]').click();
    assert.equal(new URL(page.url()).hash,platforms.extraUrl('gitlab','review',2));
    await page.goto(base+'#learn/platforms');
    assert.match(await page.locator('.platform-page ol.course-list a').first().getAttribute('href'),/\/gitlab\//);
    await page.goto(base+'#reference');
    await page.locator('#searchInput').fill('fetch without merge');
    assert.equal(await page.locator('#cardsGrid .card:visible').first().getAttribute('id'),'card-sync');
    await page.locator('.filter-pill[data-filter="essential"]').click();
    const categories=await page.locator('#cardsGrid .card:visible').evaluateAll(cards=>cards.map(card=>card.dataset.category));
    assert.ok(categories.every(category=>category==='essential'),'Reference search respects the category filter');
    if(width===390) {
      const benchmark=[
        ['undo last commit keep files','undo'],['inspect incoming changes','sync'],
        ['fetch without merge','sync'],['choose what to commit','stage'],
        ['push rejected','forge-troubleshoot'],['recover lost commit','reflog'],
        ['git init','init'],['git clone','clone'],['git diff staged','stage'],
        ['git switch -c','branch'],['merge conflict','conflict'],['git stash','stash'],
        ['git rebase','rebase'],['detached head','detached'],['git worktree','worktree'],
        ['git bisect','bisect'],['annotated tag','tag'],['force-with-lease','force-lease'],
        ['cherry-pick','cherry-pick'],['github actions workflow','pipeline']
      ];
      await page.locator('.filter-pill[data-filter="all"]').click();
      const misses=[];
      for(const [query,id] of benchmark) {
        await page.locator('#searchInput').fill(query);
        const top=await page.locator('#cardsGrid .card:visible').evaluateAll(cards=>cards.slice(0,3).map(card=>card.id));
        if(!top.includes('card-'+id))misses.push(query);
        if(query==='git rebase')assert.equal(top[0],'card-rebase','Exact command matches rank first');
      }
      assert.ok(misses.length<=2,'Search benchmark misses: '+misses.join(', '));
      console.log('Search benchmark: '+(benchmark.length-misses.length)+'/'+benchmark.length+' in the top three');
    }
    await page.goto(base+platforms.extraUrl('gitlab','automation',2));
    await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
    await page.emulateMedia({media:'print'});
    assert.equal(await page.locator('.lesson-outline').isVisible(),false);
    assert.equal(await page.getByText('Worked answer',{exact:true}).evaluate(summary=>summary.parentElement.open),false);
    await page.emulateMedia({media:'screen'});
    await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
    await page.goto(base+'#learn/platforms');
    assert.equal(await page.getByText(/practice walkthrough$/).count(),3);
    await page.locator('a[href="#learn/platforms/compare"]').click();
    assert.equal(await page.locator('.platform-comparison').count(),4);
    for(const theme of ['light','dark']) {
      await page.evaluate(t=>{document.documentElement.dataset.theme=t;document.querySelectorAll('.platform-comparison').forEach(element=>element.open=true);},theme);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),true,'Comparison fits '+width+'px in '+theme);
      await readableText(page);
      await page.screenshot({path:path.join(output,`platform-comparison-${label}-${width}-${theme}.png`),fullPage:true});
    }
    for(const id of platforms.providerIds) {
      for(const point of platforms.collaboration.checkpoints) {
        await page.goto(base+platforms.lessonUrl(id,point.id));
        await page.waitForFunction(()=>document.activeElement.id==='platformCheckpointTitle');
        const heading=await page.locator('#platformCheckpointTitle').boundingBox(),header=await page.locator('header').boundingBox();
        assert.ok(heading.y>=header.y+header.height&&heading.y+heading.height<=1000,'Focused checkpoint clears the header');
        assert.equal(await page.locator('#platformCheckpointTitle').textContent(),point.title);
        assert.equal(await page.locator('.platform-switch [aria-current="page"]').textContent(),platforms.provider(id).name);
        assert.equal(await page.locator('.lesson-outline [aria-current="step"]').getAttribute('href'),platforms.lessonUrl(id,point.id));
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),true,'Checkpoint fits viewport');
        if(point.prediction) {
          await page.locator('[data-platform-answer]').first().click();assert.notEqual(await page.locator('#platformFeedback').textContent(),'');
          const other=platforms.providerIds.find(value=>value!==id);
          const switchLink=page.locator('.platform-switch a[href="'+platforms.lessonUrl(other,point.id)+'"]');
          await switchLink.scrollIntoViewIfNeeded();
          const before=await page.locator('.platform-switch').evaluate(el=>el.getBoundingClientRect().top);
          if(width===390)await switchLink.press('Enter');
          else await switchLink.click();
          const after=await page.locator('.platform-switch').evaluate(el=>el.getBoundingClientRect().top);
          assert.ok(Math.abs(before-after)<=2,'Switching products keeps the selector at the same viewport position');
          assert.equal(await page.locator('.platform-switch [aria-current="page"]').evaluate(el=>el===document.activeElement),true);
          assert.equal(await page.locator('#platformFeedback').textContent(),'','Switching platform resets its answers');
          assert.equal(new URL(page.url()).hash,platforms.lessonUrl(other,point.id));
        }
      }
      await page.goto(base+platforms.lessonUrl(id,'readiness'));
      const state=page.locator('#platformReviewState'),feedback=page.locator('#platformReviewFeedback');
      for(const theme of ['light','dark']) {
        await page.evaluate(value=>document.documentElement.dataset.theme=value,theme);
        await readableText(page);
      }
      await page.locator('[data-platform-action="check-passed"]').focus();await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.dataset.platformAction),'approve','Review controls are keyboard reachable');
      assert.equal(await page.locator('[data-platform-action="approve"]').evaluate(element=>getComputedStyle(element).outlineStyle!=='none'),true,'Keyboard focus is visible');
      if(id==='bitbucket')await page.locator('.platform-review').screenshot({path:path.join(output,`platform-review-${label}-${width}.png`)});
      await page.locator('[data-platform-action="merge"]').click();assert.match(await feedback.textContent(),/Merge blocked/);
      await page.locator('[data-platform-action="check-passed"]').click();
      await page.locator('[data-platform-action="merge"]').click();assert.match(await feedback.textContent(),/approval/);
      await page.locator('[data-platform-action="approve"]').click();
      assert.match(await state.textContent(),/Ready under this example policy/);
      await page.locator('[data-platform-action="merge"]').click();assert.match(await state.textContent(),/merged/);
      await page.reload();assert.match(await state.textContent(),/failed for c2/);
      assert.equal(await page.locator('.practice-answer').evaluate(element=>element.open),false);
      if(id==='bitbucket') {
        await page.locator('[data-platform-action="policy"]').click();assert.match(await state.textContent(),/Recommended checks still unresolved/);
        await page.locator('[data-platform-action="merge"]').click();assert.match(await state.textContent(),/merged/);
        await page.locator('[data-platform-action="reset"]').click();
        assert.match(await page.locator('#platformPolicy').textContent(),/are required/);
      }
      const before=page.url();
      await page.locator('[data-platform-reference]').click();
      assert.equal(new URL(page.url()).hash,'#forge-'+id+'/protected-branch');
      await page.reload();
      assert.match(await page.locator('[data-platform-return]').textContent(),new RegExp(platforms.provider(id).name));
      await page.locator('[data-platform-return]').click();
      assert.equal(page.url(),before);assert.equal(new URL(page.url()).search,'');
      await page.goBack();await page.locator('[data-platform-return]').waitFor();
      await page.goForward();await page.waitForFunction(()=>document.activeElement.id==='platformCheckpointTitle');
    }
    await page.goto(base+platforms.lessonUrl('gitlab','open-request'));
    await page.locator('[data-platform-reference]').click();
    await page.locator('#searchInput').fill('fetch');
    assert.equal(new URL(page.url()).searchParams.has('q'),false);
    await page.getByRole('button',{name:'Share search link'}).click();
    await page.waitForFunction(()=>new URLSearchParams(location.search).get('q')==='fetch');
    assert.equal(await page.evaluate(()=>window.sharedSearchLink),page.url());
    assert.equal(new URL(page.url()).searchParams.get('platformProvider'),'gitlab','Reference filtering retains the selected platform');
    await page.reload();await page.locator('[data-platform-return]').click();
    assert.equal(new URL(page.url()).hash,platforms.lessonUrl('gitlab','open-request'));
    await page.goto(base+'#learn/platforms/github/collaboration/not-real');
    assert.match(await page.locator('.platform-page [role="status"]').textContent(),/unavailable/);
    await page.goto(base+'?platformProvider=gitlab&platformProvider=github&platformLesson=collaboration&platformStep=review#reference');
    assert.equal(await page.locator('[data-platform-return]').count(),0);
    assert.deepEqual(requests.filter(url=>/^https?:/.test(url)&&new URL(url).origin!==new URL(base).origin),[],'Browser exercises make no provider requests');
    assert.deepEqual(errors,[]);
    results.push({width,providerCheckpoints:15,comparisonThemes:['light','dark'],errors});
    await context.close();
  }
  fs.writeFileSync(path.join(output,`platform-browser-results-${label}.json`),JSON.stringify({target,results},null,2));
  console.log('Platform browser journeys passed for '+target);
  return results;
}
module.exports=checkPlatformTraining;

if(require.main===module) {
  const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
  const root=path.resolve(__dirname,'..'),output=path.join(root,'artifacts');
  fs.mkdirSync(output,{recursive:true});
  (async()=>{
    const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
    try {await checkPlatformTraining(browser,process.env.GITUNSTUCK_TEST_URL||pathToFileURL(path.join(root,'index.html')).href,output);}
    finally {await browser.close();}
  })().catch(error=>{console.error(error);process.exitCode=1;});
}
