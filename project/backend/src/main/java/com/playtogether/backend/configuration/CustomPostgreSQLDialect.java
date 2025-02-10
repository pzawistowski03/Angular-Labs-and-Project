package com.playtogether.backend.configuration;

import org.hibernate.dialect.PostgreSQLDialect;

public class CustomPostgreSQLDialect extends PostgreSQLDialect {
    @Override
    public String[] getDropEnumTypeCommand(String typeName) {
        return new String[] { "" };
    }
}
