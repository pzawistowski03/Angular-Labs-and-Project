package com.playtogether.backend.feature.post.repository;

import com.playtogether.backend.feature.post.model.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.Optional;
import java.util.UUID;

public interface PostRepository extends JpaRepository<Post, UUID>, JpaSpecificationExecutor<Post> {

    @Override
    @EntityGraph(attributePaths = {"owner", "games"})
    Optional<Post> findById(UUID id);

    @Override
    @EntityGraph(attributePaths = "owner")
    Page<Post> findAll(Specification<Post> specification, Pageable pageable);
}
