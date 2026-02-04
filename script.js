document.addEventListener('DOMContentLoaded', () => {
    const titleInput = document.getElementById('todo-title');
    const contentInput = document.getElementById('todo-content');
    const saveBtn = document.getElementById('save-btn');
    const todoList = document.getElementById('todo-list');

    // 1. 초기 데이터 불러오기
    loadTodos();

    // 2. 저장 버튼 클릭 이벤트
    saveBtn.addEventListener('click', () => {
        const title = titleInput.value.trim();
        const content = contentInput.value.trim();

        if (title === '') {
            alert('제목을 입력해 주세요.');
            return;
        }

        const newTodo = {
            id: Date.now(),
            title: title,
            content: content
        };

        saveTodo(newTodo);
        
        // 입력창 초기화
        titleInput.value = '';
        contentInput.value = '';
        
        renderTodoList();
    });

    // 3. 로컬 스토리지에 저장된 데이터 가져오기
    function getTodosFromStorage() {
        const todos = localStorage.getItem('todos');
        return todos ? JSON.parse(todos) : [];
    }

    // 4. 할 일 저장하기
    function saveTodo(todo) {
        const todos = getTodosFromStorage();
        todos.push(todo);
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // 5. 화면에 리스트 그리기
    function renderTodoList() {
        todoList.innerHTML = '';
        const todos = getTodosFromStorage();

        todos.forEach(todo => {
            const li = document.createElement('li');
            
            // 레이아웃 구성을 위해 div로 감쌈
            li.style.flexWrap = 'wrap'; 
            
            li.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                    <span class="todo-title-text" onclick="toggleDetail(${todo.id})">${todo.title}</span>
                    <button class="delete-btn" onclick="deleteTodo(${todo.id})">삭제</button>
                </div>
                <div id="detail-${todo.id}" class="todo-detail">
                    ${todo.content.replace(/\n/g, '<br>')}
                </div>
            `;
            
            todoList.appendChild(li);
        });
    }

    // 6. 상세 내용 토글하기 (전역 스코프에 노출)
    window.toggleDetail = function(id) {
        const detailEl = document.getElementById(`detail-${id}`);
        if (detailEl.style.display === 'block') {
            detailEl.style.display = 'none';
        } else {
            detailEl.style.display = 'block';
        }
    };

    // 7. 할 일 삭제하기 (전역 스코프에 노출)
    window.deleteTodo = function(id) {
        let todos = getTodosFromStorage();
        todos = todos.filter(todo => todo.id !== id);
        localStorage.setItem('todos', JSON.stringify(todos));
        renderTodoList();
    };

    function loadTodos() {
        renderTodoList();
    }
});
