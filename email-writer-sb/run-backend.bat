@echo off
REM AI MailCraft - Backend Startup Script
REM Reads GEMINI_API_KEY from .env file if present.
REM Never hardcode your API key in this script — use .env instead.

setlocal enabledelayedexpansion

REM Change to the directory where this script lives
cd /d "%~dp0"

REM Load environment variables from .env if it exists
if exist ".env" (
    for /f "usebackq tokens=1,* delims==" %%A in (".env") do (
        set "%%A=%%B"
    )
    echo Loaded environment from .env
) else (
    echo WARNING: No .env file found. Create one from .env.example
    echo Copy .env.example to .env and fill in your GEMINI_API_KEY.
)

REM Validate that the API key is set
if "%GEMINI_API_KEY%"=="" (
    echo.
    echo ERROR: GEMINI_API_KEY is not set.
    echo Create email-writer-sb\.env with your key. See .env.example for details.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   AI MailCraft - Backend Server
echo ========================================
echo Java Version:
java -version
echo.
echo Starting Spring Boot on http://localhost:8080 ...
echo Press CTRL+C to stop.
echo.

REM -Djava.net.preferIPv4Stack=true fixes connectivity to Gemini API
REM in environments where IPv6 resolves but is unreachable
call mvn spring-boot:run "-Dspring-boot.run.jvmArguments=-Djava.net.preferIPv4Stack=true"

pause
