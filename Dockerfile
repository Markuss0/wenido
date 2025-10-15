# Stage 1: Build the React frontend
FROM node:12.2.0-alpine as build

# Create a temporary directory for the React app
RUN mkdir -p /tmp/react

# Install Git
RUN apk update && apk --no-cache add git

# Set the working directory
WORKDIR /tmp/react

# Copy package.json and package-lock.json to the temporary directory
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install --save core-js@^3

# Copy the rest of the application files
COPY . .

# Set environment variables
ARG REACT_APP_MAPBOX_API_KEY
ENV REACT_APP_MAPBOX_API_KEY=$REACT_APP_MAPBOX_API_KEY

# Build the React application and list the build directory contents
RUN npm run build && ls -alh build 
# Stage 2: Python backend (Alpine)

FROM python:3.8.0-alpine

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

ENV APP_HOME=/home/app
RUN mkdir -p $APP_HOME
WORKDIR $APP_HOME

# 🔧 Add required system deps for cffi, cairocffi, bcrypt, psycopg2, etc.
RUN apk update && apk --no-cache add \
    bash \
    build-base \
    gcc \
    musl-dev \
    jpeg-dev \
    zlib-dev \
    postgresql-dev \
    libffi-dev \
    openssl-dev \
    cairo-dev \
    pango-dev \
    gdk-pixbuf-dev \
    pkgconf \
    python3-dev


RUN pip install --upgrade pip \
 && pip install "setuptools<60" "wheel" \
 && pip install "django-allauth==0.41.0" "PyQt5-sip==12.7.0"    
COPY requirements.txt .

# Upgrade build tools and preinstall cffi so cairocffi's setup can find it
RUN pip install --upgrade pip setuptools wheel \
 && pip install "cffi>=1.15.1" \
 && pip install -r requirements.txt

# (Optional) move extra pins into requirements.txt instead of installing separately
RUN pip install "django-allauth==0.41.0" "PyQt5-sip==12.7.0"

COPY . $APP_HOME
#COPY --from=build /tmp/react/build $APP_HOME/dist

# put built SPA where Nginx/Django are serving from
COPY --from=build /tmp/react/build $APP_HOME/static/frontend


ENTRYPOINT ["/home/app/entrypoint.sh"]
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]

