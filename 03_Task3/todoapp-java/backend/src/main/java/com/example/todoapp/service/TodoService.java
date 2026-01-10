package com.example.todoapp.service;

import com.example.todoapp.entity.Todo;
import com.example.todoapp.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    public List<Todo> getAllTodos(Boolean completed, Integer limit, Integer offset) {
        if (completed != null) {
            return todoRepository.findByCompleted(completed);
        }
        Pageable pageable = PageRequest.of(offset / limit, limit);
        Page<Todo> page = todoRepository.findAll(pageable);
        return page.getContent();
    }

    public Optional<Todo> getTodoById(Long id) {
        return todoRepository.findById(id);
    }

    public Todo createTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    public Optional<Todo> updateTodo(Long id, Todo todoDetails) {
        return todoRepository.findById(id).map(todo -> {
            todo.setTitle(todoDetails.getTitle());
            todo.setDescription(todoDetails.getDescription());
            todo.setCompleted(todoDetails.getCompleted());
            todo.setPriority(todoDetails.getPriority());
            todo.setDueDate(todoDetails.getDueDate());
            return todoRepository.save(todo);
        });
    }

    public boolean deleteTodo(Long id) {
        if (todoRepository.existsById(id)) {
            todoRepository.deleteById(id);
            return true;
        }
        return false;
    }

    @Transactional
    public Todo toggleTodoStatus(Long id) {
        Optional<Todo> optionalTodo = todoRepository.findById(id);
        if (optionalTodo.isPresent()) {
            Todo todo = optionalTodo.get();
            todo.setCompleted(!todo.getCompleted());
            return todoRepository.save(todo);
        }
        throw new RuntimeException("Todo not found");
    }

    @Transactional
    public int deleteCompletedTodos() {
        return todoRepository.deleteByCompletedTrue();
    }

    @Transactional
    public int deleteAllTodos() {
        int count = (int) todoRepository.count();
        todoRepository.deleteAll();
        return count;
    }

    public long getTotalCount() {
        return todoRepository.count();
    }
}