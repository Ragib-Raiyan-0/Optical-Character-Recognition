cat > run.sh << 'EOF'
#!/bin/bash
source venv/bin/activate
python manage.py runserver
EOF

chmod +x run.sh