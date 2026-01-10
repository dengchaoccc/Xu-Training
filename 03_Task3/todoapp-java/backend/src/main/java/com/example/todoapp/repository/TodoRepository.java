package com.example.todoapp.repository;

import com.example.todoapp.entity.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {

    List<Todo> findByCompleted(Boolean completed);

    @Modifying
    @Query("DELETE FROM Todo t WHERE t.completed = true")
    int deleteByCompletedTrue();

    @Modifying
    @Query("UPDATE Todo t SET t.completed = :completed WHERE t.id = :id")
    int updateCompletedById(@Param("id") Long id, @Param("completed") Boolean completed);
}