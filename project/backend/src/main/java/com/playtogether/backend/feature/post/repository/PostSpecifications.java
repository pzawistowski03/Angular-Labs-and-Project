package com.playtogether.backend.feature.post.repository;

import com.playtogether.backend.feature.game.model.Game;
import com.playtogether.backend.feature.post.dto.PostFilter;
import com.playtogether.backend.feature.post.model.Post;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;

public final class PostSpecifications {

    private PostSpecifications() {
    }

    public static Specification<Post> matching(PostFilter filter) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (StringUtils.hasText(filter.title())) {
                predicates.add(cb.like(
                        cb.lower(root.get("title")),
                        "%" + escapeLike(filter.title().trim().toLowerCase()) + "%",
                        '\\'
                ));
            }

            if (filter.microphone() != null) {
                predicates.add(cb.equal(root.get("microphoneRequired"), filter.microphone()));
            }

            if (StringUtils.hasText(filter.game())) {
                Subquery<Long> withGame = query.subquery(Long.class);
                Root<Post> subPost = withGame.correlate(root);
                Join<Post, Game> games = subPost.join("games");
                withGame.select(cb.literal(1L)).where(cb.equal(games.get("title"), filter.game()));
                predicates.add(cb.exists(withGame));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }

    private static String escapeLike(String value) {
        return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }
}
