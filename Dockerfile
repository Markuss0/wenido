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

# Stage 2: Set Up the Python backend
FROM python:3.8.0-alpine

# Set environment variables to prevent Python from writing bytecode files and ensure output is not buffered
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Define and create the application directory
ENV APP_HOME=/home/app
RUN mkdir -p $APP_HOME
WORKDIR $APP_HOME

# Install system dependencies for building Python packages
RUN apk update && apk --no-cache add \
    bash \
    build-base \
    gcc \
    libgcc \
    musl-dev \
    jpeg-dev \
    zlib-dev \
    postgresql-dev \
    libffi-dev \
    capstone-dev \
    python3-dev

# Copy requirements file and install Python dependencies
COPY requirements.txt .
RUN pip install --upgrade pip
RUN pip install -r requirements.txt 
RUN pip install "django-allauth==0.41.0"
RUN pip install "PyQt5-sip==12.7.0"
#RUN pip install psycopg2-binary --user
#RUN pip install PyQt5==5.14.1
#RUN pip install -r requirements.txt

# Copy the rest of the application code to the container
COPY . $APP_HOME

# Copy the compiled React frontend from the build stage to the container
COPY --from=build /tmp/react/build $APP_HOME/dist

# Collect static files (specific to Django applications)
#CMD python manage.py collectstatic --no-input --clear

# Define the entrypoint script to run when the container starts
ENTRYPOINT ["/home/app/entrypoint.sh"]

# Command to start the Django server
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
