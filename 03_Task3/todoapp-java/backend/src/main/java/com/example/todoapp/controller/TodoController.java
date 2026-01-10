package com.example.todoapp.controller;

import com.example.todoapp.entity.Todo;
import com.example.todoapp.service.TodoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/todos")
@CrossOrigin(origins = "*")
public class TodoController {

    private final TodoService todoService;

    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllTodos(
            @RequestParam(required = false) Boolean completed,
            @RequestParam(defaultValue = "100") Integer limit,
            @RequestParam(defaultValue = "0") Integer offset) {
        List<Todo> todos = todoService.getAllTodos(completed, limit, offset);
        Map<String, Object> response = new HashMap<>();
        response.put("code", 200);
        response.put("message", "success");
        response.put("data", todos);
        response.put("total", todoService.getTotalCount());
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createTodo(@RequestBody Todo todo) {
        Todo createdTodo = todoService.createTodo(todo);
        Map<String, Object> response = new HashMap<>();
        response.put("code", 201);
        response.put("message", "Todo created successfully");
        response.put("data", createdTodo);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateTodo(@PathVariable Long id, @RequestBody Todo todoDetails) {
        Optional<Todo> updatedTodo = todoService.updateTodo(id, todoDetails);
        if (updatedTodo.isPresent()) {
            Map<String, Object> response = new HashMap<>();
            response.put("code", 200);
            response.put("message", "Todo updated successfully");
            response.put("data", updatedTodo.get());
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("code", 404);
            response.put("message", "Todo not found");
            response.put("detail", "Todo with id " + id + " does not exist");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteTodo(@PathVariable Long id) {
        boolean deleted = todoService.deleteTodo(id);
        if (deleted) {
            Map<String, Object> response = new HashMap<>();
            response.put("code", 200);
            response.put("message", "Todo deleted successfully");
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("code", 404);
            response.put("message", "Todo not found");
            response.put("detail", "Todo with id " + id + " does not exist");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<Map<String, Object>> toggleTodoStatus(@PathVariable Long id) {
        try {
            Todo toggledTodo = todoService.toggleTodoStatus(id);
            Map<String, Object> response = new HashMap<>();
            response.put("code", 200);
            response.put("message", "Todo status toggled successfully");
            Map<String, Object> data = new HashMap<>();
            data.put("id", toggledTodo.getId());
            data.put("completed", toggledTodo.getCompleted());
            data.put("updated_at", toggledTodo.getUpdatedAt());
            response.put("data", data);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, Object> response = new HashMap<>();
            response.put("code", 404);
            response.put("message", "Todo not found");
            response.put("detail", "Todo with id " + id + " does not exist");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    @DeleteMapping("/completed")
    public ResponseEntity<Map<String, Object>> deleteCompletedTodos() {
        int deletedCount = todoService.deleteCompletedTodos();
        Map<String, Object> response = new HashMap<>();
        response.put("code", 200);
        response.put("message", "Completed todos deleted successfully");
        response.put("deleted_count", deletedCount);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/all")
    public ResponseEntity<Map<String, Object>> deleteAllTodos() {
        int deletedCount = todoService.deleteAllTodos();
        Map<String, Object> response = new HashMap<>();
        response.put("code", 200);
        response.put("message", "All todos deleted successfully");
        response.put("deleted_count", deletedCount);
        return ResponseEntity.ok(response);
    }
}