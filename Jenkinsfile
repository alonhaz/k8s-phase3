pipeline {
  agent any

  environment {
    IMAGE_NAME = "myapp"
    IMAGE_TAG  = "latest"
    NAMESPACE  = "myapp"
    RELEASE    = "myapp"
    CHART_PATH = "./myapp"
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Build Image') {
      steps {
        sh '''
          cd app
          docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .
          minikube image load ${IMAGE_NAME}:${IMAGE_TAG}
        '''
      }
    }

    stage('Test') {
      steps {
        sh '''
          cd app
          npm test
        '''
      }
    }

    stage('Helm Lint') {
      steps {
        sh 'helm lint ${CHART_PATH}'
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          helm upgrade --install ${RELEASE} ${CHART_PATH} \
            -n ${NAMESPACE} --create-namespace
          kubectl rollout status deploy/${RELEASE} -n ${NAMESPACE} --timeout=120s
        '''
      }
    }
  }
}
