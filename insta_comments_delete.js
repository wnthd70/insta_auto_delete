(async () => {
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    /**
    * 작업이 끝났을 경우 정상적으로 끝났는지 확인하는 기준으로 problmeBtn(에러)이 있는지 혹은 selectBtn(정상)이 있는지 확인
    */
    const checkFinish = async () => {
        
        for(let i=1; i<30; i++){
            await delay(1000);
            let problmeBtn = document.querySelector('button[class="_a9-- _ap36 _a9_1"]');
            let selectBtn = document.querySelector('[style="pointer-events: auto; margin-right: 16px; cursor: pointer; -webkit-tap-highlight-color: transparent;"]');
            if(problmeBtn) {
                console.log('에러 발생');
                problmeBtn.click();
            }else if(selectBtn){
                console.log('다음 작업 진행');
                await delay(1000);
                return;
            }else{
                console.log(`${i}번째 로딩 중...`);
            }
        }


    } // checkFinish end

    const active = async () => {
        const selectBtn = document.querySelector('[style="pointer-events: auto; margin-right: 16px; cursor: pointer; -webkit-tap-highlight-color: transparent;"]');
    
        selectBtn.click();
        await delay(1000);

        const commentList = document.querySelectorAll('[style="pointer-events: auto; flex-grow: 1; justify-content: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent;"]');

        // forEach 대신 for...of 사용 → delay 가능
        let count = 0;
        for (const comment of commentList) {
            comment.click();
            count++;
            console.log(`댓글 클릭 수 : ${count}`);
            if(count>40) break;
            await delay(100); // 댓글 클릭 사이 대기
        }

        const deleteBtn = document.querySelectorAll('[style="pointer-events: auto; width: auto; min-height: 32px; cursor: pointer; -webkit-tap-highlight-color: transparent; align-items: center; justify-content: center;"]');
        deleteBtn[1].click();
        await delay(1000);

        const realDeleteBtn = document.querySelector('[class="_a9-- _ap36 _a9_1"]');
        realDeleteBtn.click();
    
        await checkFinish();
        await active();
    } // active end
    

    try{
        await active();
    }catch(e){
        console.error(`에러 발생: ${e.message}`);
    }
    

})();
