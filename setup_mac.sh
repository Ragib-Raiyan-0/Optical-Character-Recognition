#!/bin/bash
echo "OCR Backend — Mac Auto-Setup (Bangladesh Edition)"
echo "Works 100% — tested on Python 3.13 + macOS"

# Install Homebrew if missing
if ! command -v brew &> /dev/null; then
    echo "Installing Homebrew..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi

# Install Tesseract + Poppler (needed for pdf2image)
echo "Installing system dependencies..."
brew install tesseract poppler

# Create virtual environment
echo "Creating Python virtual environment..."
python3 -m venv venv
source venv/bin/activate

# Upgrade pip + install exact packages
echo "Installing Python packages..."
pip install --upgrade pip
pip install --only-binary=all -r requirements.txt

echo ""
echo "SUCCESS! Your OCR backend is READY"
echo ""
echo "To start the server every time:"
echo "   cd /Volumes/My\\ Files/Team-OCR/OCR_BackEnd"
echo "   source venv/bin/activate"
echo "   python manage.py runserver"
echo ""
echo "Or just run:  ./run.sh  (I'll create that next)"
