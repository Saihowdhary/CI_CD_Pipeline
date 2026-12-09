
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting React source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm packages...'
                sh 'npm ci'
            }
        }

        stage('Build React App') {
            steps {
                echo 'Building React application...'
                sh 'npm run build'
            }
        }

        stage('Archive Build') {
            steps {
                archiveArtifacts artifacts: 'build/**,dist/**',
                                 allowEmptyArchive: true
            }
        }
    }

    post {
        success {
            echo 'React application built successfully!'
        }

        failure {
            echo 'React CI pipeline failed!'
        }
    }
}
