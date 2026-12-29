## Overview

This one takes code straight from GitHub, writes test cases for it and uses large language models (LLMs) to work out what broke. It was built for **Thomson Reuters**, to cut down on reviewing code by hand.

## Features

- **GitHub Code Ingestion**: Pulls source code directly from GitHub repositories
- **Automated Test Case Generation**: Generates test cases for ingested code automatically
- **LLM-Powered Debugging**: Utilizes Large Language Models to identify and debug errors
- **Dockerized Deployment**: Fully containerized for consistent and portable execution
- **Reduced Review Cycles**: Significantly cuts down manual code review effort

## Architecture

- **Frontend:** Next.js
- **Backend:** Python
- **Infrastructure:** Docker
- **AI/LLM:** Large Language Models for test generation and error debugging
- **Integration:** GitHub API for code ingestion
