package com.keyrus.payment.config.db;

import io.r2dbc.spi.ConnectionFactories;
import io.r2dbc.spi.ConnectionFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.r2dbc.config.AbstractR2dbcConfiguration;
import org.springframework.data.r2dbc.repository.config.EnableR2dbcRepositories;

import java.math.BigDecimal;

@Configuration
@EnableR2dbcRepositories
public class DatabaseConfig extends AbstractR2dbcConfiguration {
  @Value("${spring.r2dbc.url}")
  private String dbUrl;
  @Override
  public ConnectionFactory connectionFactory() {
    return ConnectionFactories.get(dbUrl);
  }
}