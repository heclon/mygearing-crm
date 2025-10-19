#!/bin/bash

# Script to install git hooks for the project
# Run this after cloning the repository: ./scripts/setup-git-hooks.sh

echo "🔧 Setting up git hooks..."
echo ""

# Create hooks directory if it doesn't exist
mkdir -p .git/hooks

# Create pre-push hook
cat > .git/hooks/pre-push << 'EOF'
#!/bin/sh

# Pre-push hook to run all tests (frontend and backend)
# This hook is called by "git push" and runs all tests before allowing push

echo "🧪 Running all tests before push..."
echo ""

# Track overall test status
OVERALL_EXIT_CODE=0

# Run frontend tests
echo "📱 Running frontend tests..."
npm test

FRONTEND_EXIT_CODE=$?

if [ $FRONTEND_EXIT_CODE -ne 0 ]; then
  echo ""
  echo "❌ Frontend tests failed!"
  OVERALL_EXIT_CODE=1
else
  echo "✅ Frontend tests passed!"
fi

echo ""

# Check if backend tests exist and run them
if [ -d "backend" ] || [ -f "pytest.ini" ] || [ -f "requirements.txt" ]; then
  echo "🔧 Running backend tests..."
  
  # Check if pytest is available
  if command -v pytest &> /dev/null; then
    pytest
    BACKEND_EXIT_CODE=$?
    
    if [ $BACKEND_EXIT_CODE -ne 0 ]; then
      echo ""
      echo "❌ Backend tests failed!"
      OVERALL_EXIT_CODE=1
    else
      echo "✅ Backend tests passed!"
    fi
  else
    echo "⚠️  Backend detected but pytest not found. Skipping backend tests."
    echo "💡 Install pytest to run backend tests: pip install pytest"
  fi
  
  echo ""
fi

# Check overall status
if [ $OVERALL_EXIT_CODE -ne 0 ]; then
  echo ""
  echo "❌ Tests failed! Push aborted."
  echo "💡 Fix the failing tests or use 'git push --no-verify' to skip this hook."
  exit 1
fi

echo ""
echo "✅ All tests passed! Proceeding with push..."
exit 0
EOF

# Make hooks executable
chmod +x .git/hooks/pre-push

echo "✅ Git hooks installed successfully!"
echo ""
echo "📝 Installed hooks:"
echo "  - pre-push: Runs all tests (frontend + backend) before git push"
echo ""
echo "What it checks:"
echo "  📱 Frontend: npm test (Jest)"
echo "  🔧 Backend: pytest (if backend exists)"
echo ""
echo "💡 To skip hooks temporarily, use: git push --no-verify"


